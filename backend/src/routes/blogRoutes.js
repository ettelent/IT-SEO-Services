import express from 'express'
import * as blogController from '../controllers/blogController.js'

const router = express.Router()

// GET /api/blog - Get all blog posts
router.get('/', blogController.getAllPosts)

// GET /api/blog/:slug - Get post by slug
router.get('/:slug', blogController.getPostBySlug)

// POST /api/blog - Create new post (admin only)
router.post('/', blogController.createPost)

export default router
