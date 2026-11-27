// Pose l'icône et les infos de version sur Victory Hub.exe sans rcedit/wine
// (permet de compiler l'exe Windows depuis Linux ou macOS).
const fs = require('fs');
const path = require('path');

exports.default = async function afterPack(ctx) {
  if (ctx.electronPlatformName !== 'win32') return;
  const ResEdit = require('resedit');
  const exe = path.join(ctx.appOutDir, `${ctx.packager.appInfo.productFilename}.exe`);
  const ico = path.join(ctx.packager.projectDir, 'assets', 'icon.ico');
  const version = ctx.packager.appInfo.version;

  const exeData = ResEdit.NtExecutable.from(fs.readFileSync(exe), { ignoreCert: true });
  const res = ResEdit.NtExecutableResource.from(exeData);
  const iconFile = ResEdit.Data.IconFile.from(fs.readFileSync(ico));
  const groups = ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
  const groupId = groups.length ? groups[0].id : 1;
  const lang = groups.length ? groups[0].lang : 1033;
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries, groupId, lang, iconFile.icons.map((i) => i.data));

  const vi = ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
  if (vi) {
    const [a, b, c] = version.split('.').map(Number);
    vi.setFileVersion(a, b, c, 0, 1033);
    vi.setProductVersion(a, b, c, 0, 1033);
    vi.setStringValues({ lang: 1033, codepage: 1200 }, {
      FileDescription: 'Victory Hub', ProductName: 'Victory Hub', CompanyName: 'UFStudios',
      OriginalFilename: 'Victory Hub.exe', InternalName: 'Victory Hub', LegalCopyright: 'UFStudios'
    });
    vi.outputToResourceEntries(res.entries);
  }
  res.outputResource(exeData);
  fs.writeFileSync(exe, Buffer.from(exeData.generate()));
  console.log('  • afterPack: icon + version info set on', path.basename(exe));
};
