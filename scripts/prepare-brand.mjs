// Dérivés recadrés des pixels officiels, aucun tracé ni redessin.
import sharp from 'sharp';
const input = 'public/brand/LOGO SAS JIREH_BORDEAU.png';
const mark = await sharp(input).extract({left: 980, top: 190, width: 1540, height: 1360}).trim({ background: '#ffffff', threshold: 20 }).png().toBuffer();
const wordmark = await sharp(input).extract({left: 980, top: 1810, width: 1540, height: 460}).trim({ background: '#ffffff', threshold: 20 }).png().toBuffer();
await sharp(mark).resize(180,180,{fit:'contain',background:'#ffffff'}).extend({top:14,bottom:14,left:14,right:14,background:'#ffffff'}).toFile('public/brand/monogramme.png');
const smallMark=await sharp(mark).resize(115,110,{fit:'contain',background:'#ffffff'}).png().toBuffer();
const smallWord=await sharp(wordmark).resize(310,96,{fit:'contain',background:'#ffffff'}).png().toBuffer();
await sharp({create:{width:460,height:164,channels:3,background:'#ffffff'}}).composite([{input:smallMark,left:8,top:27},{input:smallWord,left:142,top:34}]).png().toFile('public/brand/logo-navigation.png');
