const ProFileMdFile = import.meta.glob("@/content/profile_posts/*.md",{
    eager: true,
    import: 'default',
    query: '?raw'
})

const profileMdFile = (modules) => {
    return Object.entries(modules).map(([path, content]) => {
        const slug = path.split('/').pop().replace('.md', '')
        return { 
            slug: slug,
            md: content 
        }
    })
}

export const profilePosts = profileMdFile(ProFileMdFile)