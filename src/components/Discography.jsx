
import { useState } from 'react'
import '../styles/discography.css'

import herCover from '../assets/images/album-her.jpg'
import rubyCover from '../assets/images/album-ruby.jpg'
import rubyCompleteCover from '../assets/images/album-ruby-complete.jpg'
import fallenAngelCover from '../assets/images/ep-fallen-angel.jpg'

const releases = [
  {
    id: 'her',
    title: 'HER',
    year: '2022',
    type: 'THE 1ST STUDIO ALBUM',
    cover: herCover,
    tracks: [
      'Blind Eyes',
      'HER',
      'Cherry Sky',
      'Drive U Crazy',
      'New Woman (feat. ROSALÍA)',
      'Creppin´',
      'Invasion',
      'Dopamine',
      'Dead Man Runnin´',
      '28 Reasons',
      'Anywhere But Home',
    ],
  },
  {
    id: 'ruby',
    title: 'Ruby',
    year: '2025',
    type: 'THE 2ND STUDIO ALBUM',
    cover: rubyCover,
    tracks: [
      'Intro : JANE with FKJ',
      'like JENNIE',
      'start a war',
      'Handlebars (feat. Dua Lipa)',
      'with the IE (way up)',
      'ExtraL (feat. Doechii)',
      'Mantra',
      'Love Hangover (feat. Dominic Fike)',
      'ZEN',
      'Damn Right (feat. Childish Gambino & Kali Uchis)',
      'F.T.S.',
      'Filter',
      'Seoul City',
      'Starlight',
      'twin',
    ],
  },
  {
    id: 'ruby-complete',
    title: 'Ruby (The Complete Collection)',
    year: '2026',
    type: 'SPECIAL EDITION',
    cover: rubyCompleteCover,
    tracks: [
      'like JENNIE (Extended Remix)',
      'like JENNIE (EDM Remix)',
      'Handlebars (Just JENNIE)',
      'ExtraL (Just JENNIE)',
      'Love Hangover (Just JENNIE)',
      'Damn Right (Just JENNIE)',
      'Intro : JANE with FKJ',
      'like JENNIE',
      'start a war',
      'Handlebars (feat. Dua Lipa)',
      'with the IE (way up)',
      'ExtraL (feat. Doechii)',
      'Mantra',
      'Love Hangover (feat. Dominic Fike)',
      'ZEN',
      'Damn Right (feat. Childish Gambino & Kali Uchis)',
      'F.T.S.',
      'Filter',
      'Seoul City',
      'Starlight',
      'twin',
    ],
  },
  {
    id: 'fallen-angel',
    title: 'Fallen Angel',
    year: '2026',
    type: 'SPECIAL EP',
    cover: fallenAngelCover,
    tracks: [
      'FALLEN ANGEL',
      'HEAVEN',
      'Less than a lover',
    ],
  },
]

const groupAlbums = [
  { title: 'Velvet Hour', year: '2017' },
  { title: 'Play With Fire', year: '2018' },
  { title: 'Midnight Theory', year: '2019' },
  { title: 'No Rules', year: '2020' },
  { title: 'Afterglow', year: '2021' },
  { title: 'FIVE', year: '2022' },
]

function Discography() {
  const [openAlbum, setOpenAlbum] = useState(null)

  function toggleTracklist(id) {
    setOpenAlbum(openAlbum === id ? null : id)
  }

  return (
    <section className="discography" id="discography">
      <div className="discography-heading">
        <span className="section-label">MUSIC & PROJECTS</span>
        <h2>Her <span>discography.</span></h2>
        <p>
          Every chapter, every sound, every version of herself.
        </p>
      </div>

      <div className="discography-grid">
        {releases.map((album, index) => (
          <article className="album-card" key={album.id}>
            <div className="album-cover-wrapper">
              <img
                src={album.cover}
                alt={`${album.title} album cover`}
                className="album-cover"
              />
              <span className="album-number">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="album-info">
              <span className="album-type">{album.type}</span>
              <h3>{album.title}</h3>
              <span className="album-year">{album.year}</span>

              <button
                className="tracklist-button"
                onClick={() => toggleTracklist(album.id)}
                aria-expanded={openAlbum === album.id}
              >
                {openAlbum === album.id ? 'CLOSE TRACKLIST' : 'VIEW TRACKLIST'}
                <span>{openAlbum === album.id ? '−' : '+'}</span>
              </button>

              {openAlbum === album.id && (
                <ol className="tracklist">
                  {album.tracks.map((track, trackIndex) => (
                    <li key={`${album.id}-${trackIndex}`}>
                      <span className="track-number">
                        {String(trackIndex + 1).padStart(2, '0')}
                      </span>
                      <span>{track}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="group-discography">
        <div className="group-heading">
          <span className="section-label">BEFORE THE SOLO ERA</span>
          <h2>VELVET<span>5</span></h2>
          <p>Her journey with the group that started it all.</p>
          <span className="group-status">CURRENTLY ON HIATUS</span>
        </div>

        <div className="group-albums">
          {groupAlbums.map((album, index) => (
            <div className="group-album" key={album.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{album.title}</h3>
              <p>{album.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Discography
