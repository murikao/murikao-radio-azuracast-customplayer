[site]: https://github.com/murikao/
[mit]: https://www.opensource.org/licenses/mit-license.php
[repo]: https://github.com/murikao/radio-azuracast-customplayer
[demo]: https://souljazz.mpia.com.br
[azuracast]: https://souljazz.mpia.com.br
[audioapi]: https://developer.mozilla.org/en-US/docs/Web/API/AudioContext
[vue]: https://github.com/vuejs/vue
[node]: https://nodejs.org/

## Soul & Jazz Custom Player for AzuraCast
Custom AzuraCast web player built for the Soul & Jazz stations hosted at [souljazz.mpia.com.br][azuracast].

This project pulls all public stations exposed by the target AzuraCast instance and provides a lightweight Vue.js UI to browse, favorite, and listen to each stream.

## Demo Screenshots
![AzuraCast-Player](./thumb.png)

![AzuraCast-Player](./thumb2.png)

This Vue.js application reads the AzuraCast stations list and now playing endpoints, providing local fallback cover art (`public/img/station_art_*.png`) when branded artwork is unavailable. The audio visualizer uses Three.js and the [HTML5 Web Audio Context API][audioapi].

## Install
Clone this repository :
```
git clone https://github.com/murikao/radio-azuracast-customplayer.git
```

### Configure your AzuraCast server
Edit `src/js/config.js` and set the API base URL:

```javascript
apiBaseUrl: 'https://your-azuracast-server.com'

```

### Project setup
```
npm install
```
#### Compiles for development
```
npm run dev
```

#### Compiles and hot-reloads for development
```
npm run init
```
#### Compiles and minifies for production
```
npm run build
```

## TODO
- [ ] Option get Cover Artworks from Deezer or/and from Spotify.
- [ ] Make song request form and work with AzuraCast server.
- [x] Get Station image branding

### Author
[Murikao][site]

### License
Licensed under [MIT][mit].

## Credits
* [rainner/soma-fm-player](https://github.com/rainner/soma-fm-player)
