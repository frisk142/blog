const DEFAULT_COVER = '/images/03.jpg'

const BlogImagesModules = import.meta.glob("@/assets/Images/blog_Images/*.{png,jpg,jpeg,webp}",{ eager: true, import: 'default' })
const BlogImagesOneModules = import.meta.glob("@/assets/Images/blog_imagesone/*.{png,jpg,jpeg,webp}",{ eager: true, import: 'default' })
const ShowImagesModules = import.meta.glob("@/assets/Images/show_images/*.{png,jpg,jpeg,webp}",{ eager: true, import: 'default' })

const essayMdFileModules = import.meta.glob('@/content/essay/*.md', { eager:true , query: '?raw', import: 'default'})
const techMdFileModules = import.meta.glob('@/content/tech/*.md',{ eager:true , query: '?raw', import: 'default'})

const getImages = (modules) => Object.values(modules)
const getMds = (modules, imgList, type) => Object.entries(modules).map(([path, content], index) => {

  const dateMatch = content.match(/date:\s*['"]?([\d-]+)['"]?/)
  const dateStr = dateMatch ? dateMatch[1] : '未知日期' 

  return {
    slug: path.split('/').pop().replace(".md", ""),
    type: type,
    content: content,
    cover: imgList[index % imgList.length] || DEFAULT_COVER,
    date: dateStr
  }
})

export const ShowImgList = getImages(ShowImagesModules)
export const BlogImgList = getImages(BlogImagesModules)
export const BlogImgOneList = getImages(BlogImagesOneModules)
export const essayMdList = getMds(essayMdFileModules, ShowImgList, 'essay')
export const techMdList = getMds(techMdFileModules, BlogImgOneList, 'tech')

let visibleEssayMdList = [...essayMdList]
let visibleTechMdList = [...techMdList]

if (import.meta.env.VITE_HIDE_DEMO === 'true') {
  const isDemo = (item) => item.slug === 'test' || item.slug === 'demo'
  visibleEssayMdList = visibleEssayMdList.filter(item => !isDemo(item))
  visibleTechMdList = visibleTechMdList.filter(item => !isDemo(item))
}

const ShowmaxLen = Math.max(ShowImgList.length, visibleEssayMdList.length)
const BlogmaxLen = Math .max(BlogImgOneList.length, visibleTechMdList.length)
const BlogImgmaxLen = Math.max(BlogImgList.length)

export const Blog_Img_List = Array.from({ length: BlogImgmaxLen }).map((_, index) => ({
  BlogImg: BlogImgList[index % BlogImgList.length] || DEFAULT_COVER,
}))

export const ShowImg_MdFile_List = Array.from({ length: ShowmaxLen }).map((_, index) => ({
  showImg: ShowImgList[index % ShowImgList.length] || DEFAULT_COVER,
  md: visibleEssayMdList[index % visibleEssayMdList.length] || null
}))

export const BlogImgOne_MdFile_List = Array.from({ length: BlogmaxLen }).map((_, index) => ({
  BlogImgone: BlogImgOneList[index % BlogImgOneList.length] || DEFAULT_COVER,
  md: visibleTechMdList[index % visibleTechMdList.length] || null,
}))

export const getArticleData = (type, slug) => {
  const allArticle = [...techMdList, ...essayMdList]
  return allArticle.find(item => item.slug === slug) || null
}

export const AllArticles = [...essayMdList, ...techMdList].sort((a,b) => {
  return (b.date || "").localeCompare(a.date || "")
})