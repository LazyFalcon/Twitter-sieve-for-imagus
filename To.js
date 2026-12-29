:
// User variable
const images_only = false // On image hover, true shows single image without album or video

if($[4]&&!images_only&&location.pathname?.startsWith('/i/chat/'))return $[4]+'#mp4'

const n=this.node, id=$[4] ? '_video_object_' : $[0].match(/\/([^\/?.]+)(?:[?.]|$)/)?.[1]||'';

const upgrade = img => '#'+img.replace(/\.([a-z0-9]{3,4}):?\w*$|\?format=(\w+)&.+/,'.$1$2?name=orig').replace('webp','#jpg png#')+'\n'+img.replace(/\.([a-z0-9]{3,4}):?\w*$|\?format=(\w+)&.+/,'.$1$2?name=large').replace('webp','#jpg png#');

if(location.hostname.endsWith('sotwe.com')&&/^(?:img-content$|video-player)/.test(n.className))return '//sotwe_album/'+$[0]

if($[2])return $[1]+'1500x500';

if($[3])return n.closest('a')?.querySelector('img[src][draggable="true"]')?.src?.replace(/_[a-z0-9]+\./, '.')||'';

if(!/\b(?:x|twitter)\.com$/.test(location.hostname)||images_only)return upgrade($[4] ? n.closest('[data-testid="videoComponent"]').querySelector('video[poster]').poster : $[0]);

const mediaItem = n.closest('[role="listitem"]');
const photoLink = mediaItem?.querySelector(
    'a[href*="/status/"][href*="/photo/"]'
);

const statusLink =
    photoLink ||
    n.closest('article')?.querySelector('a[href*="/status/"][aria-label]') ||
    n.closest('a[href*="/status/"][role="link"]') ||
    n.closest('article,div[class="css-1dbjc4n r-1iusvr4 r-16y2uox r-a5pmau r-bnwqim"],div[class="css-1dbjc4n r-1iusvr4 r-16y2uox r-bnwqim"]')
        ?.querySelector('a[href*="/status/"]') ||
    n.closest('[class="css-175oi2r r-184en5c"]')
        ?.nextSibling?.querySelector('a[href*="/status/"]');

const tweetUrl = statusLink?.href?.replace(
    /^(https:\/\/[^\/]+\/[^\/]+\/status\/\d+).*/,
    '$1?img_id/' + id
);

return tweetUrl || upgrade($[0]);