/**
 * YUUKII CATALOG ENGINE v13.0
 * Text-Only Mode + Search + Auto-Copy + "For You" + "Drumming" + "Chill" + "Random" + "Indian" + "IEM" + Removal + Streaming Links
 */

// --- CONFIGURATION ---
const CONFIG = {
    API_KEYS: [
        'b25b959554ed76058ac220b7b2e0a026',
        '147b4d1c3a640165780a2212f458117d',
        '609605c31758774786d70d2492582772',
        '2b8a07f6e695276e053f3e8f804564c7'
    ],
    ENDPOINTS: {
        LASTFM: 'https://ws.audioscrobbler.com/2.0/',
    },
    GENRES: [
        'Math Rock', 'Jazz Fusion', 'Progressive Metal', 'Djent', 'Neo-Soul', 
        'Funk', 'Afrobeat', 'Breakbeat', 'Post-Rock', 'IDM', 'Glitch Pop', 
        'Nu Jazz', 'Gospel', 'Instrumental Hip-Hop', 'Latin Jazz', 'Technical Death Metal',
        'Shoegaze', 'Dream Pop', 'Art Pop', 'Indie Rock', 'J-Rock'
    ],
    DRUMMING_TRACKS: [
        { title: 'Houseplant', artist: 'Sound Nepal', tag: 'Drum Practice' },
        { title: 'The Sound of Muzak', artist: 'Porcupine Tree', tag: 'Drum Practice' },
        { title: 'Schism', artist: 'Tool', tag: 'Drum Practice' },
        { title: 'Lingus', artist: 'Snarky Puppy', tag: 'Drum Practice' },
        { title: 'Physical Education', artist: 'Animals As Leaders', tag: 'Drum Practice' },
        { title: 'YYZ', artist: 'Rush', tag: 'Drum Practice' },
        { title: 'Cissy Strut', artist: 'The Meters', tag: 'Drum Practice' },
        { title: 'Rosanna', artist: 'Toto', tag: 'Drum Practice' },
        { title: '50 Ways to Leave Your Lover', artist: 'Paul Simon', tag: 'Drum Practice' },
        { title: 'Bleed', artist: 'Meshuggah', tag: 'Drum Practice' },
        { title: 'Seven Days', artist: 'Sting', tag: 'Drum Practice' },
        { title: 'Actual Proof', artist: 'Herbie Hancock', tag: 'Drum Practice' },
        { title: 'Toxicity', artist: 'System of a Down', tag: 'Drum Practice' },
        { title: 'Fool in the Rain', artist: 'Led Zeppelin', tag: 'Drum Practice' },
        { title: 'Smells Like Teen Spirit', artist: 'Nirvana', tag: 'Drum Practice' }, 
        { title: 'Everlong', artist: 'Foo Fighters', tag: 'Drum Practice' },
        { title: 'Digital Bath', artist: 'Deftones', tag: 'Drum Practice' },
        { title: 'My Hero', artist: 'Foo Fighters', tag: 'Drum Practice' },
        { title: 'Ticks & Leeches', artist: 'Tool', tag: 'Drum Practice' },
        { title: 'Goliath', artist: 'Karnivool', tag: 'Drum Practice' }
    ],
    IEM_TRACKS: [
        { title: 'Bubbles', artist: 'Yosi Horikawa', tag: 'Soundstage' },
        { title: 'Hotel California (Live on MTV)', artist: 'Eagles', tag: 'Imaging' },
        { title: 'Get Lucky', artist: 'Daft Punk', tag: 'Clarity' },
        { title: 'Limit to Your Love', artist: 'James Blake', tag: 'Sub-Bass' },
        { title: 'Tin Pan Alley', artist: 'Stevie Ray Vaughan', tag: 'Dynamics' },
        { title: 'Giorgio by Moroder', artist: 'Daft Punk', tag: 'Detail' },
        { title: 'Contact', artist: 'Daft Punk', tag: 'Layering' },
        { title: 'Hey Now', artist: 'London Grammar', tag: 'Bass Depth' },
        { title: 'Letter', artist: 'Yosi Horikawa', tag: 'Texture' },
        { title: 'Royals', artist: 'Lorde', tag: 'Bass Control' },
        { title: 'Bohemian Rhapsody', artist: 'Queen', tag: 'Separation' },
        { title: 'Take Five', artist: 'The Dave Brubeck Quartet', tag: 'Timbre' },
        { title: 'Dreams', artist: 'Fleetwood Mac', tag: 'Mids' },
        { title: 'Africa', artist: 'Toto', tag: 'Balance' },
        { title: 'Teardrop', artist: 'Massive Attack', tag: 'Atmosphere' }
    ],
    // Manual Indian sets to ensure quality as Last.fm tags can be messy
    FUSION_ARTISTS: ['Agam', 'Thaikkudam Bridge', 'Avial', 'Motherjane', 'Masala Coffee', 'The Local Train', 'Indian Ocean', 'Parvaaz', 'Pineapple Express', 'Project Malabaricus', 'Swarathma', 'Raghu Dixit', 'Benny Dayal', 'Job Kurian', 'Rex Vijayan'],
    MALAYALAM_ARTISTS: ['Job Kurian', 'Avial', 'Thaikkudam Bridge', 'Rex Vijayan', 'Neha Nair', 'Yakzan Gary Pereira', 'Shaan Rahman', 'Gopi Sundar', 'Sushin Shyam', 'Jakes Bejoy', 'Govind Vasantha', 'Hesham Abdul Wahab', 'Bijibal', 'Deepak Dev', 'Rahul Raj'],
    CHILL_GENRES: ['Lo-Fi', 'Ambient', 'Chillhop', 'Downtempo', 'Jazz Hop', 'Study Beats', 'Piano', 'Acoustic'],
    RANDOM_GENRES: ['Jazz', 'Classical', 'Rock', 'Electronic', 'Hip-Hop', 'Pop', 'Soul', 'Funk', 'Metal', 'Folk'],
    PAGE_SIZE: 30
};

// --- UTILITIES ---
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s); 

// --- STATE STORE ---
class Store {
    constructor() {
        this.state = {
            view: 'discover', 
            currentGenre: CONFIG.GENRES[0],
            queue: [], 
            library: [], 
            nowPlaying: null,
            isPlaying: false,
            pages: {}, 
            seenIds: new Set(),
            searchMode: false,
            drumMode: false,
            chillMode: false,
            randomMode: false,
            indianMode: false,
            iemMode: false
        };
        
        CONFIG.GENRES.forEach(g => {
            this.state.pages[g] = Math.floor(Math.random() * 5) + 1; 
        });
        
        this.loadLibrary();
    }

    loadLibrary() {
        const saved = localStorage.getItem('yuukii_lib');
        if (saved) {
            try {
                this.state.library = JSON.parse(saved);
                this.notify('libraryUpdated');
            } catch(e) {}
        }
    }

    setGenre(g) {
        this.state.currentGenre = g;
        this.state.searchMode = false;
        this.state.drumMode = false;
        this.state.chillMode = false;
        this.state.randomMode = false;
        this.state.indianMode = false;
        this.state.iemMode = false;
        this.state.queue = [];
        this.state.pages[g] = Math.floor(Math.random() * 10) + 1;
        this.notify('genreChanged');
    }

    setForYouMode(tracks) {
        this.state.view = 'foryou';
        this.state.currentGenre = "Recommended For You";
        this.state.searchMode = false;
        this.state.drumMode = false;
        this.state.chillMode = false;
        this.state.randomMode = false;
        this.state.indianMode = false;
        this.state.iemMode = false;
        this.state.queue = tracks;
        this.notify('queueUpdated');
        this.notify('genreChanged');
    }

    setDrumMode() {
        this.state.view = 'drum';
        this.state.currentGenre = "Drum Practice";
        this.state.searchMode = false;
        this.state.drumMode = true;
        this.state.chillMode = false;
        this.state.randomMode = false;
        this.state.indianMode = false;
        this.state.iemMode = false;
        
        const drumTracks = [...CONFIG.DRUMMING_TRACKS].sort(() => Math.random() - 0.5);
        this.state.queue = this._mapTracks(drumTracks, 'Drum Practice');
        this.notify('queueUpdated');
        this.notify('genreChanged');
    }

    setIEMMode() {
        this.state.view = 'iem';
        this.state.currentGenre = "IEM Essentials";
        this.state.searchMode = false;
        this.state.drumMode = false;
        this.state.chillMode = false;
        this.state.randomMode = false;
        this.state.indianMode = false;
        this.state.iemMode = true;
        
        const tracks = [...CONFIG.IEM_TRACKS].sort(() => Math.random() - 0.5);
        this.state.queue = tracks.map(t => ({
            id: btoa(encodeURIComponent(`${t.title}-${t.artist}`)).replace(/=/g, ''),
            title: t.title,
            artist: t.artist,
            tag: t.tag || 'IEM Test',
            image: null
        }));
        this.notify('queueUpdated');
        this.notify('genreChanged');
    }

    setChillMode() {
        this.state.view = 'chill';
        this.state.currentGenre = "Chill / Lo-Fi";
        this.state.searchMode = false;
        this.state.drumMode = false;
        this.state.chillMode = true;
        this.state.randomMode = false;
        this.state.indianMode = false;
        this.state.iemMode = false;
        this.state.queue = [];
        this.notify('genreChanged');
    }

    setRandomMode() {
        this.state.view = 'random';
        this.state.currentGenre = "Random Gems";
        this.state.searchMode = false;
        this.state.drumMode = false;
        this.state.chillMode = false;
        this.state.randomMode = true;
        this.state.indianMode = false;
        this.state.iemMode = false;
        this.state.queue = [];
        this.notify('genreChanged');
    }

    setIndianMode(modeName) {
        this.state.view = 'indian';
        this.state.currentGenre = modeName; 
        this.state.searchMode = false;
        this.state.drumMode = false;
        this.state.chillMode = false;
        this.state.randomMode = false;
        this.state.indianMode = true;
        this.state.iemMode = false;
        this.state.queue = [];
        this.state.pages[modeName] = 1; // Reset page for artist rotation
        this.notify('genreChanged');
    }

    addMoreDrumTracks() {
       const drumTracks = [...CONFIG.DRUMMING_TRACKS].sort(() => Math.random() - 0.5);
       const newQueue = this._mapTracks(drumTracks, 'Drum Practice', true);
       this.state.queue.push(...newQueue);
       this.notify('queueUpdated');
    }

    addMoreIEMTracks() {
       const tracks = [...CONFIG.IEM_TRACKS].sort(() => Math.random() - 0.5);
       const newQueue = tracks.map(t => ({
            id: btoa(encodeURIComponent(`${t.title}-${t.artist}`)).replace(/=/g, '') + Math.random().toString(36).substring(7),
            title: t.title,
            artist: t.artist,
            tag: t.tag || 'IEM Test',
            image: null
       }));
       this.state.queue.push(...newQueue);
       this.notify('queueUpdated');
    }

    _mapTracks(tracks, tag, unique = false) {
        return tracks.map(t => ({
            id: btoa(encodeURIComponent(`${t.title}-${t.artist}`)).replace(/=/g, '') + (unique ? Math.random().toString(36).substring(7) : ''),
            title: t.title,
            artist: t.artist,
            tag: tag,
            image: null
       }));
    }

    setSearchResults(tracks, query) {
        this.state.searchMode = true;
        this.state.currentGenre = `Search: ${query}`;
        this.state.queue = tracks;
        this.notify('queueUpdated');
        this.notify('genreChanged');
    }

    addToQueue(tracks) {
        // Ensure Unique IDs across the session
        const unique = tracks.filter(t => !this.state.seenIds.has(t.id));
        unique.forEach(t => this.state.seenIds.add(t.id));
        
        // Shuffle batch
        unique.sort(() => Math.random() - 0.5);
        this.state.queue.push(...unique);
        this.notify('queueUpdated');
    }

    setNowPlaying(track) {
        this.state.nowPlaying = track;
        this.state.isPlaying = true;
        this.notify('trackChanged');
    }

    addToLibrary(track) {
        if (!this.state.library.find(t => t.id === track.id)) {
            this.state.library.unshift({ ...track, addedAt: Date.now() });
            localStorage.setItem('yuukii_lib', JSON.stringify(this.state.library));
            this.notify('libraryUpdated');
            return true;
        }
        return false;
    }

    removeFromLibrary(id) {
        this.state.library = this.state.library.filter(t => t.id !== id);
        localStorage.setItem('yuukii_lib', JSON.stringify(this.state.library));
        this.notify('libraryUpdated');
    }

    subscribe(event, callback) {
        if (!this.listeners) this.listeners = {};
        if (!this.listeners[event]) this.listeners[event] = [];
        this.listeners[event].push(callback);
    }

    notify(event) {
        if (this.listeners && this.listeners[event]) {
            this.listeners[event].forEach(cb => cb(this.state));
        }
    }
}

// --- API LAYER ---
class API {
    constructor() { this.keyIndex = 0; }
    getKey() { return CONFIG.API_KEYS[this.keyIndex]; }
    
    rotateKey() {
        this.keyIndex = (this.keyIndex + 1) % CONFIG.API_KEYS.length;
    }

    safeBtoa(str) {
        return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g,
            (match, p1) => String.fromCharCode('0x' + p1)));
    }

    async fetchTracks(genre, page) {
        try {
            const key = this.getKey();
            const url = `${CONFIG.ENDPOINTS.LASTFM}?method=tag.gettoptracks&tag=${encodeURIComponent(genre)}&api_key=${key}&format=json&limit=${CONFIG.PAGE_SIZE}&page=${page}`;
            return this._execute(url, 'tag');
        } catch (e) { return []; }
    }

    async fetchTracksByArtistList(artistList) {
        // Pick 3 random artists from the list to keep things fresh but not overwhelming
        const shuffled = [...artistList].sort(() => 0.5 - Math.random()).slice(0, 3);
        const promises = shuffled.map(artist => this.getTopTracksByArtist(artist));
        const results = await Promise.all(promises);
        return results.flat().sort(() => Math.random() - 0.5);
    }

    async searchTracks(query) {
        try {
            const key = this.getKey();
            const url = `${CONFIG.ENDPOINTS.LASTFM}?method=track.search&track=${encodeURIComponent(query)}&api_key=${key}&format=json&limit=60`;
            return this._execute(url, 'search');
        } catch (e) { return []; }
    }

    async getSimilar(artist) {
        try {
            const key = this.getKey();
            const url = `${CONFIG.ENDPOINTS.LASTFM}?method=artist.getsimilar&artist=${encodeURIComponent(artist)}&api_key=${key}&format=json&limit=10`;
            const res = await fetch(url);
            const data = await res.json();
            return data.similarartists?.artist || [];
        } catch(e) { return []; }
    }

    async getTopTracksByArtist(artist) {
        try {
            const key = this.getKey();
            const url = `${CONFIG.ENDPOINTS.LASTFM}?method=artist.gettoptracks&artist=${encodeURIComponent(artist)}&api_key=${key}&format=json&limit=10`;
            return this._execute(url, 'artist_top');
        } catch(e) { return []; }
    }

    async _execute(url, type) {
        const res = await fetch(url);
        if (res.status === 403) {
            this.rotateKey();
            throw new Error('KEY_LIMIT');
        }
        const data = await res.json();
        
        let rawTracks = [];
        if (type === 'tag') rawTracks = data.tracks?.track || [];
        if (type === 'search') rawTracks = data.results?.trackmatches?.track || [];
        if (type === 'artist_top') rawTracks = data.toptracks?.track || [];

        if (!Array.isArray(rawTracks)) rawTracks = [rawTracks];

        return rawTracks.map(t => ({
            id: this.safeBtoa(`${t.name}-${t.artist.name || t.artist}`.toLowerCase()).replace(/=/g, ''),
            title: t.name,
            artist: typeof t.artist === 'object' ? t.artist.name : t.artist,
            url: t.url,
            tag: type === 'search' ? 'Search Result' : (type === 'artist_top' ? 'Recommended' : 'Discover')
        }));
    }
}

// --- UI RENDERER ---
class UI {
    constructor(store) {
        this.store = store;
        
        store.subscribe('queueUpdated', () => this.renderQueue());
        store.subscribe('trackChanged', () => this.updateHeroTitle());
        store.subscribe('genreChanged', () => {
            this.renderGenres();
            this.renderQueue();
            this.updateHeroTitle();
            if(!store.state.searchMode) $('#search-input').value = '';
        });
        store.subscribe('libraryUpdated', () => {
            const count = this.store.state.library.length;
            const badge = $('#lib-count-badge');
            if (count > 0) {
                badge.innerText = count;
                badge.classList.remove('hidden');
            }
            if (this.store.state.view === 'library') this.renderLibrary();
        });
    }

    renderGenres() {
        const list = $('#genre-list');
        const current = this.store.state.currentGenre;
        
        list.innerHTML = CONFIG.GENRES.map(g => {
            const isActive = g === current;
            return `
                <button onclick="app.switchGenre('${g}')" 
                    class="genre-btn w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border border-transparent
                    ${isActive ? 'active shadow-subtle' : 'text-ink-dim hover:bg-white hover:text-ink'}">
                    ${g}
                </button>
            `;
        }).join('');
    }

    updateHeroTitle() {
        $('#hero-genre-title').innerText = this.store.state.currentGenre;
    }

    renderQueue() {
        if (this.store.state.view === 'library') return;
        
        const list = $('#track-list');
        const tracks = this.store.state.queue;
        const currentId = this.store.state.nowPlaying?.id;

        if (tracks.length === 0) {
            list.innerHTML = `<div class="py-12 text-center text-ink-dim">No tracks found.</div>`;
            return;
        }

        list.innerHTML = tracks.map((t, idx) => {
            const isPlaying = t.id === currentId;
            
            const lowerTitle = t.title.toLowerCase();
            const isInstrumental = lowerTitle.includes('instrumental') || lowerTitle.includes('remaster') || t.tag === 'Post-Rock' || t.tag === 'IDM'; 
            const vocalTag = isInstrumental ? '<span class="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded border border-blue-200">No Vocal</span>' : '';

            // Streaming Links
            const spotifyLink = `https://open.spotify.com/search/${encodeURIComponent(t.title + " " + t.artist)}`;
            const appleLink = `https://music.apple.com/us/search?term=${encodeURIComponent(t.title + " " + t.artist)}`;

            return `
            <div class="track-row flex items-center gap-4 p-3 rounded-lg border-b border-border/50 cursor-pointer group ${isPlaying ? 'playing' : ''}" onclick="app.playTrack('${t.id}')">
                <div class="w-8 flex justify-center text-xs font-mono text-ink-dim">
                    <span class="group-hover:hidden">${isPlaying ? '<i class="ph-fill ph-speaker-high text-accent"></i>' : idx + 1}</span>
                    <span class="hidden group-hover:block text-ink"><i class="ph-fill ph-play"></i></span>
                </div>
                
                <div class="flex-1 min-w-0">
                    <div class="font-bold text-sm text-ink truncate ${isPlaying ? 'text-accent' : ''}">${t.title}</div>
                    <div class="text-xs text-ink-dim truncate flex items-center gap-2">
                        <span>${t.artist}</span>
                        ${vocalTag}
                    </div>
                </div>

                <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href="${spotifyLink}" target="_blank" class="p-2 text-green-600 hover:text-green-500" onclick="event.stopPropagation()" title="Spotify">
                        <i class="ph-bold ph-spotify-logo"></i>
                    </a>
                    <a href="${appleLink}" target="_blank" class="p-2 text-pink-600 hover:text-pink-500" onclick="event.stopPropagation()" title="Apple Music">
                        <i class="ph-bold ph-apple-logo"></i>
                    </a>
                    <button class="p-2 hover:text-accent" onclick="event.stopPropagation(); app.copyText('${t.title} - ${t.artist}')" title="Copy">
                        <i class="ph-bold ph-copy"></i>
                    </button>
                    <button class="p-2 hover:text-accent" onclick="event.stopPropagation(); app.absorbTrack('${t.id}')" title="Save">
                        <i class="ph-bold ph-plus"></i>
                    </button>
                </div>
            </div>
            `;
        }).join('');
    }

    renderLibrary() {
        const list = $('#track-list');
        const tracks = this.store.state.library;
        $('#list-title').innerText = "Collection";

        if (tracks.length === 0) {
            list.innerHTML = `<div class="py-20 text-center text-ink-dim font-medium">No tracks saved yet.</div>`;
            return;
        }

        list.innerHTML = tracks.map((t, idx) => {
            const spotifyLink = `https://open.spotify.com/search/${encodeURIComponent(t.title + " " + t.artist)}`;
            const appleLink = `https://music.apple.com/us/search?term=${encodeURIComponent(t.title + " " + t.artist)}`;

            return `
            <div class="track-row flex items-center gap-4 p-3 rounded-lg border-b border-border/50 cursor-pointer group" onclick="app.playTrack('${t.id}')">
                <div class="w-8 text-xs font-mono text-ink-dim text-center">${idx + 1}</div>
                <div class="flex-1 min-w-0">
                    <div class="font-bold text-sm text-ink truncate">${t.title}</div>
                    <div class="text-xs text-ink-dim truncate">${t.artist}</div>
                </div>
                <div class="text-[10px] text-ink-dim bg-gray-100 px-2 py-0.5 rounded mr-2">
                    ${t.tag}
                </div>
                <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href="${spotifyLink}" target="_blank" class="p-2 text-green-600" onclick="event.stopPropagation()">
                        <i class="ph-bold ph-spotify-logo"></i>
                    </a>
                    <a href="${appleLink}" target="_blank" class="p-2 text-pink-600" onclick="event.stopPropagation()">
                        <i class="ph-bold ph-apple-logo"></i>
                    </a>
                    <button class="p-2 text-ink-dim hover:text-red-500" onclick="event.stopPropagation(); app.removeFromLibrary('${t.id}')" title="Remove">
                        <i class="ph-bold ph-trash"></i>
                    </button>
                </div>
            </div>
        `}).join('');
    }

    toggleSidebar() {
        const sb = $('#sidebar');
        const ov = $('#sidebar-overlay');
        sb.classList.toggle('-translate-x-full');
        ov.classList.toggle('hidden');
    }

    showToast(msg) {
        const toast = $('#toast');
        const text = $('#toast-msg');
        text.innerText = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
}

// --- APP CONTROLLER ---
class App {
    constructor() {
        this.store = new Store();
        this.api = new API();
        this.ui = new UI(this.store);
        this.isLoading = false;
        this.init();
    }

    async init() {
        this.ui.renderGenres();
        // Check library count
        const count = this.store.state.library.length;
        if (count > 0) $('#lib-count-badge').innerText = count;
        
        // Infinite Scroll
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !this.isLoading) {
                const s = this.store.state;
                // Trigger loadMore for Indian modes to fetch more random artist tracks
                if (!s.searchMode && !s.drumMode && !s.iemMode) {
                     this.loadMore();
                } else if (s.drumMode) {
                    this.store.addMoreDrumTracks();
                } else if (s.iemMode) {
                    this.store.addMoreIEMTracks();
                }
            }
        }, { root: $('#main-scroll'), threshold: 0.1 });
        observer.observe($('#loader-sentinel'));

        await this.switchGenre(this.store.state.currentGenre);
    }

    async performSearch(query) {
        if (!query.trim()) return;
        
        this.isLoading = true;
        $('#loader-sentinel').style.opacity = '1';
        
        const results = await this.api.searchTracks(query);
        this.store.setSearchResults(results, query);
        
        this.isLoading = false;
        $('#loader-sentinel').style.opacity = '0';
    }

    async switchGenre(genre) {
        this.store.setGenre(genre);
        $('#main-scroll').scrollTo(0,0);
        await this.loadMore();
        
        // Auto play first
        if (!this.store.state.nowPlaying && this.store.state.queue.length > 0) {
            this.playTrack(this.store.state.queue[0].id);
        }
    }

    async generateRecommendations() {
        const library = this.store.state.library;
        if (library.length === 0) {
            this.ui.showToast("Add tracks to library first!");
            return;
        }

        this.isLoading = true;
        $('#loader-sentinel').style.opacity = '1';
        this.ui.showToast("Analyzing Collection...");

        const seeds = [...library].sort(() => 0.5 - Math.random()).slice(0, 3);
        let recs = [];

        for (const seed of seeds) {
            const similar = await this.api.getSimilar(seed.artist);
            const topSimilar = similar.slice(0, 2);
            for (const artist of topSimilar) {
                const tracks = await this.api.getTopTracksByArtist(artist.name);
                recs.push(...tracks);
            }
        }

        recs.sort(() => 0.5 - Math.random());
        this.store.setForYouMode(recs);
        
        this.isLoading = false;
        $('#loader-sentinel').style.opacity = '0';
    }

    setView(view) {
        this.store.state.view = view;
        this.store.state.searchMode = false;
        this.store.state.drumMode = false;
        this.store.state.chillMode = false;
        this.state.randomMode = false;
        this.state.indianMode = false;
        this.state.iemMode = false;
        
        const btnD = $('#nav-discover');
        const btnL = $('#nav-library');
        const btnF = $('#nav-foryou');
        
        const activeClass = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors bg-white text-ink shadow-sm border border-border";
        const inactiveClass = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink";

        // Reset all
        [btnD, btnL, btnF].forEach(b => b.className = inactiveClass);

        if (view === 'library') {
            btnL.className = activeClass;
            this.ui.renderLibrary();
        } else if (view === 'foryou') {
            btnF.className = activeClass;
            this.generateRecommendations();
        } else {
            btnD.className = activeClass;
            $('#list-title').innerText = "Song Catalogue";
            if(this.store.state.currentGenre === "Drum Practice") this.switchGenre(CONFIG.GENRES[0]);
            else this.ui.renderQueue();
        }
    }

    loadDrummingSet() {
        this.store.setDrumMode();
        this.store.state.view = 'discover'; 
        $$('nav button').forEach(b => b.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink");
        $('#list-title').innerText = "Drum Practice";
        this.ui.renderQueue();
    }

    loadIEMSet() {
        this.store.setIEMMode();
        this.store.state.view = 'discover'; 
        $$('nav button').forEach(b => b.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink");
        $('#list-title').innerText = "IEM Essentials";
        this.ui.renderQueue();
    }

    loadChillSet() {
        this.store.setChillMode();
        this.store.state.view = 'discover';
        $$('nav button').forEach(b => b.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink");
        $('#list-title').innerText = "Chill / Lo-Fi";
        const genre = CONFIG.CHILL_GENRES[Math.floor(Math.random() * CONFIG.CHILL_GENRES.length)];
        this.switchGenre(genre);
    }

    loadRandomSet() {
        this.store.setRandomMode();
        this.store.state.view = 'discover';
        $$('nav button').forEach(b => b.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink");
        $('#list-title').innerText = "Random Gems";
        const genre = CONFIG.RANDOM_GENRES[Math.floor(Math.random() * CONFIG.RANDOM_GENRES.length)];
        this.switchGenre(genre);
    }

    loadMalayalamSet() {
        this.store.setIndianMode("Malayalam");
        this.store.state.view = 'discover';
        $$('nav button').forEach(b => b.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink");
        $('#list-title').innerText = "Malayalam Tunes";
        this.loadMore(); 
    }

    loadHindiSet() {
        this.store.setIndianMode("Hindi");
        this.store.state.view = 'discover';
        $$('nav button').forEach(b => b.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink");
        $('#list-title').innerText = "Bollywood / Hindi";
        this.loadMore();
    }

    async loadIndianFusionSet() {
        this.store.setIndianMode("Indian Fusion");
        this.store.state.view = 'discover';
        $$('nav button').forEach(b => b.className = "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-ink-dim hover:bg-white hover:text-ink");
        $('#list-title').innerText = "Indian Fusion";
        this.loadMore();
    }

    async loadMore() {
        let genre = this.store.state.currentGenre;
        let tracks = [];
        
        this.isLoading = true;
        $('#loader-sentinel').style.opacity = '1';

        // CUSTOM LOGIC FOR INDIAN MODES
        if (this.store.state.indianMode) {
            if (genre === "Malayalam") {
                tracks = await this.api.fetchTracksByArtistList(CONFIG.MALAYALAM_ARTISTS);
            } else if (genre === "Indian Fusion") {
                tracks = await this.api.fetchTracksByArtistList(CONFIG.FUSION_ARTISTS);
            } else if (genre === "Hindi") {
                // Hindi is broad, use Bollywood tag but shuffle pages
                const page = Math.floor(Math.random() * 20) + 1;
                tracks = await this.api.fetchTracks('bollywood', page);
            }
        } 
        else if(this.store.state.chillMode) {
            genre = CONFIG.CHILL_GENRES[Math.floor(Math.random() * CONFIG.CHILL_GENRES.length)];
            const page = Math.floor(Math.random() * 5) + 1;
            tracks = await this.api.fetchTracks(genre, page);
        } 
        else if(this.store.state.randomMode) {
            genre = CONFIG.RANDOM_GENRES[Math.floor(Math.random() * CONFIG.RANDOM_GENRES.length)];
            const page = Math.floor(Math.random() * 5) + 1;
            tracks = await this.api.fetchTracks(genre, page);
        }
        else {
            // Standard Genre Logic
            if(!genre || typeof genre !== 'string') genre = CONFIG.GENRES[0];
            const page = this.store.state.pages[genre] || 1;
            tracks = await this.api.fetchTracks(genre, page);
            this.store.state.pages[genre]++;
        }

        if (tracks.length > 0) {
            this.store.addToQueue(tracks);
        }

        this.isLoading = false;
        $('#loader-sentinel').style.opacity = '0';
    }

    playTrack(id) {
        const track = this.store.state.queue.find(t => t.id === id) || this.store.state.library.find(t => t.id === id);
        if (track) {
            this.store.setNowPlaying(track);
            this.copyText(`${track.title} - ${track.artist}`);
        }
    }

    copyText(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).catch(() => {
                this.fallbackCopy(text);
            });
        } else {
            this.fallbackCopy(text);
        }
        this.ui.showToast(`Copied: ${text}`);
    }

    fallbackCopy(text) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        } catch(e) {
            console.error("Copy failed", e);
        }
    }

    copyTrackInfo() {
        const track = this.store.state.nowPlaying;
        if(track) this.copyText(`${track.title} - ${track.artist}`);
    }

    absorbCurrent() {
        if (this.store.state.nowPlaying) {
            this.store.addToLibrary(this.store.state.nowPlaying);
            this.ui.showToast('Saved to Collection');
        }
    }

    absorbTrack(id) {
        const track = this.store.state.queue.find(t => t.id === id);
        if (track) {
            this.store.addToLibrary(track);
            this.ui.showToast('Saved to Collection');
        }
    }

    removeFromLibrary(id) {
        this.store.removeFromLibrary(id);
        this.ui.showToast('Removed from Collection');
    }

    filterQueue(val) {
        this.store.state.filter = val;
        this.ui.renderQueue();
    }

    refresh() { window.location.reload(); }
}

// --- START ---
const app = new App();
const ui = app.ui;