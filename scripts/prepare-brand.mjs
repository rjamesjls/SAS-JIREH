// Dérivés recadrés des pixels officiels (logo SJ fourni par SAS JIREH), aucun tracé ni redessin.
import sharp from 'sharp';
const input = 'public/brand/LOGO SAS JIREH_SJ.png';
const flat = await sharp(input).flatten({ background: '#ffffff' }).png().toBuffer();
const cut = async (left, top, width, height) => sharp(await sharp(flat).extract({ left, top, width, height }).png().toBuffer()).trim({ background: '#ffffff', threshold: 20 }).png().toBuffer();
const mark = await cut(250, 30, 380, 390);      // monogramme SJ
const wordmark = await cut(220, 420, 440, 110); // SAS JIREH — Au Royaume de Naina
await sharp(mark).resize(180, 180, { fit: 'contain', background: '#ffffff' }).extend({ top: 14, bottom: 14, left: 14, right: 14, background: '#ffffff' }).toFile('public/brand/monogramme.png');
const smallMark = await sharp(mark).resize(118, 140, { fit: 'contain', background: '#ffffff' }).png().toBuffer();
const smallWord = await sharp(wordmark).resize(310, 96, { fit: 'contain', background: '#ffffff' }).png().toBuffer();
await sharp({ create: { width: 460, height: 164, channels: 3, background: '#ffffff' } }).composite([{ input: smallMark, left: 8, top: 12 }, { input: smallWord, left: 142, top: 34 }]).png().toFile('public/brand/logo-navigation.png');
