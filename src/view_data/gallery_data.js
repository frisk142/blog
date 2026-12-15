import { galleryConfig as defaultConfig } from '@/config/gallery_config.js'

const DEFAULT_COVER = 'public/images/03.jpg'

const localModules = import.meta.glob('@/config/gallery_config.js',{
    eager: true,
})

const allImageModules = import.meta.glob('@/assets/Images/gallery_images/**/*.{jpg,png,jpeg,webp}',{
    eager: true,
    import: 'default'
});

const localMoudule = Object.values(localModules)[0]

export const galleryConfig = localMoudule?.galleryConfig || defaultConfig


export const galleryAlbums = galleryConfig.map((galleryConfig) => {
    const albumImages = Object.entries(allImageModules)
    .filter(([path,_]) => path.includes(`${galleryConfig.folder}`))
    .map(([_, imgUrl]) => imgUrl)

    return {
      ...galleryConfig,
        coverImages: [
            albumImages[0] || DEFAULT_COVER,
            albumImages[1] || albumImages[0] || DEFAULT_COVER,
            albumImages[2] || albumImages[0] || DEFAULT_COVER,
        ],
        allImages: albumImages
    }  
    
})

export const getAlbumDetail = (id) => {
    return galleryAlbums.find(album => album.id === id) || null
}

console.log("galleryAlbums", galleryAlbums)
console.log("allImageModules", allImageModules)
