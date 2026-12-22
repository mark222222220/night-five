import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {musicLink}=await import('data:text/javascript;base64,'+readFileSync('yandex.js').toString('base64'))
const root='https://music.yandex.ru/', id='ed.04bd226b-63ef-caa4-80ce-e22af861549f'
const canonical=[
 [root+'artist/3095130?utm_source=web&utm_medium=copy_link','artist/3095130'],
 ['//music.yandex.ru/artist/3095130/tracks','artist/3095130'],
 [root+'iframe/artist/3095130/','artist/3095130'],
 [root+'track/71263?share=123','track/71263'],
 [root+'album/419460/track/71263','album/419460/track/71263'],
 ['music.yandex.ru/album/419460/','album/419460'],
 [root+'playlists/'+id,'playlists/'+id],
 [root+'users/yandexmusic/playlists/1245','playlist/yandexmusic/1245'],
 [root+'iframe/#track/71263/419460','album/419460/track/71263'],
 ['<iframe src="'+root+'iframe/album/419460" width="100%"></iframe>','album/419460']
]
for(const [input,path] of canonical){
 const out=musicLink(input)
 assert.equal(out.src,root+'iframe/'+path)
 assert.equal(musicLink(out.url).src,out.src)
 assert.equal(out.track,path.includes('track/'))
}
const invalid=[root+'artist/bad',root+'artist/3095130/unsafe','https://music.yandex.ru.evil.invalid/track/4',root+'home','https://me@music.yandex.ru/track/4','ftp://music.yandex.ru/album/1','javascript:alert(1)',null,'',root+'users/./playlists/123',root+'track/1%2F2','<iframe src="https://invalid.invalid/"></iframe>']
for(const input of invalid)assert.equal(musicLink(input),null)
console.log(canonical.length,'valid links and',invalid.length,'invalid inputs verified')
