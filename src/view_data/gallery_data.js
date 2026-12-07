import { galleryConfig } from '@/config/gallery_config.js'

const allImageModules = import.meta.glob('@/assets/Images/gallery_images/*.{jpg,png,jpeg,webp}',{
    eager: true,
    import: 'default'
});

const allImagesArray = Object.values(allImageModules)

export const galleryAlbums = galleryConfig.map((config, index) => {
    const startIdx = index * 3
    const albumImages = allImagesArray.slice(startIdx, startIdx + 3) 

    return {
        ...config,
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