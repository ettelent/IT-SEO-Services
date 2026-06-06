import express from 'express'
import * as projectController from '../controllers/projectController.js'

const router = express.Router()

// GET /api/projects - Get all projects
router.get('/', projectController.getAllProjects)

// GET /api/projects/:id - Get project by ID
router.get('/:id', projectController.getProjectById)

// POST /api/projects - Create new project (admin only)
router.post('/', projectController.createProject)

export default router
