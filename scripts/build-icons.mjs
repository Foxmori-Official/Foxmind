import sharp from 'sharp'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'

await mkdir('public/icons/ui', { recursive: true })
for (const name of await readdir('assets/ui-icons')) {
  if (!name.endsWith('.png.b64')) continue
  await writeFile('public/icons/ui/' + name.slice(0, -4), Buffer.from(await readFile('assets/ui-icons/' + name, 'utf8'), 'base64'))
}

for (const size of [16, 32, 48, 128, 512]) {
  await sharp('public/icons/foxmind.svg', { density: 384 })
    .resize(size, size)
    .png()
    .toFile('public/icons/foxmind-' + size + '.png')
}
