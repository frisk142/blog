const avaterImg = import.meta.glob("@/assets/Images/avater_images/*.{jpg,peng,jpeg,webp}",{
    eager: true,
    import: "default" 
})

const ProFile = import.meta.glob("@/assets/Images/Profile_images/*.{jpg,jepg,peng,webp}",{
    eager: true,
    import: "default"
})

export const profile_avater = Object.values(avaterImg)
export const Profile_img = Object.values(ProFile)

