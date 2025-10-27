/**
 * AzuraCast API handler
 */

import config from './config'

const LOCAL_STATION_ART = {
  1: '/public/img/station_art_1.png',
  2: '/public/img/station_art_2.png',
}
const GENERIC_STATION_ART = '/public/img/station_art_generic.png'

export default {
  // get station data from api
  getChannels(callback) {
    const apiurl = config.apiBaseUrl + '/api/stations'
    const error = 'There was a problem fetching the latest list of music channels from AzuraCast.'

    fetch(apiurl)
      .then((e) => e.json())
      .then((res) => {
        const list = this._parseChannels(res)
        if (!list.length) return callback(error, [])
        return Promise.all(list.map((station) => this._loadAlbumArt(station)))
          .then(() => callback(null, res))
          .catch(() => callback(null, res))
      })
      .catch((e) => {
        return callback(error + String(e.message || ''), [])
      })
  },

  // fetch songs for a channel
  getSongs(channel, callback) {
    const apiurl = channel.songsurl || ''
    const title = channel.name || '...'
    const error = 'There was a problem loading the list of songs for channel ' + title + ' from AzuraCast.'

    fetch(apiurl)
      .then((e) => e.json())
      .then((res) => {
        if (!res) return callback(error, [])
        return callback(null, res)
      })
      .catch((e) => {
        return callback(error + String(e.message || ''), [])
      })
  },

  // parse station list from api response
  _parseChannels(station) {
    let output = []
    if (Array.isArray(station)) {
      for (let c of station) {
        c.plsfile = c.playlist_pls_url
        c.mp3file = c.listen_url
        c.songsurl = config.apiBaseUrl + '/api/nowplaying/' + c.id
        c.infourl = c.url
        c.twitter = c.twitter ? 'https://twitter.com/@' + c.twitter : ''
        c.route = '/station/' + c.shortcode
        c.listeners = c.mounts[0].listeners.current | 0
        c.updated = c.updated | 0
        c.favorite = false
        c.active = false
        c.imgLogo = c.logo_url || c.station_logo || c.art || this._buildDefaultAlbumArt(c)
        output.push(c)
      }
    }
    return output
  },

  // fetch station custom album art asset and attach to station
  _loadAlbumArt(station) {
    if (!station) return Promise.resolve()

    station.imgLogo = station.imgLogo || this._buildDefaultAlbumArt(station)
    return Promise.resolve()
  },

  // construct fallback logo path based on station shortcode
  _buildDefaultAlbumArt(station) {
    if (!station) return ''
    if (station.default_album_art_url) return this._normalizeAssetUrl(station.default_album_art_url)
    if (station.art) return this._normalizeAssetUrl(station.art)
    if (station.id && LOCAL_STATION_ART[station.id]) return LOCAL_STATION_ART[station.id]
    return GENERIC_STATION_ART
  },

  // ensure asset URL is absolute
  _normalizeAssetUrl(assetUrl) {
    if (!assetUrl) return ''
    if (assetUrl.startsWith('http://') || assetUrl.startsWith('https://')) return assetUrl
    return config.apiBaseUrl + assetUrl
  },

}
