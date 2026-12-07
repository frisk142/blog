import { galleryConfig } from '@/config/gallery_config.js'

const allImageModules = import.meta.glob('@/assets/Images/gallery_images/**/*.{jpg,png,jpeg,webp}',{
    eager: true,
    import: 'default'
});


export const galleryAlbums = galleryConfig.map((galleryConfig) => {
    const albumImages = Object.entries(allImageModules)
    .filter(([path,_]) => path.includes(`${galleryConfig.folder}`))
    .map(([_, imgUrl]) => imgUrl)

    return {
      ...galleryConfig,
        coverImages: [
            albumImages[0] || '',
            albumImages[1] || albumImages[0] || '',
            albumImages[2] || albumImages[0] || '',
        ],
        allImages: albumImages
    }  
    
})

export const getAlbumDetail = (id) => {
    return galleryAlbums.find(album => album.id === id) || null
}

console.log("galleryAlbums", galleryAlbums)
console.log("allImageModules", allImageModules)
