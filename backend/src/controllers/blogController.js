import { query } from '../config/database.js'

// Get all blog posts
export const getAllPosts = async (req, res) => {
  try {
    const posts = await query(
      'SELECT * FROM blog_posts WHERE published = 1 ORDER BY created_at DESC'
    )
    res.json({
      success: true,
      count: posts.length,
      data: posts
    })
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении статей'
    })
  }
}

// Get blog post by slug
export const getPostBySlug = async (req, res) => {
  try {
    const { slug } = req.params
    const posts = await query(
      'SELECT * FROM blog_posts WHERE slug = ? AND published = 1',
      [slug]
    )

    if (posts.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Статья не найдена'
      })
    }

    // Increment views
    await query(
      'UPDATE blog_posts SET views = views + 1 WHERE id = ?',
      [posts[0].id]
    )

    res.json({
      success: true,
      data: posts[0]
    })
  } catch (error) {
    console.error('Error fetching blog post:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении статьи'
    })
  }
}

// Create new blog post
export const createPost = async (req, res) => {
  try {
    const { title, slug, excerpt, content, image_url, category, tags } = req.body

    const result = await query(
      `INSERT INTO blog_posts
       (title, slug, excerpt, content, image_url, category, tags, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [title, slug, excerpt, content, image_url, category, tags]
    )

    res.status(201).json({
      success: true,
      message: 'Статья успешно создана',
      data: {
        id: result.insertId,
        title,
        slug
      }
    })
  } catch (error) {
    console.error('Error creating blog post:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка при создании статьи'
    })
  }
}
