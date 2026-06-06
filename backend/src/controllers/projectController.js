import { query } from '../config/database.js'

// Get all projects
export const getAllProjects = async (req, res) => {
  try {
    const projects = await query(
      'SELECT * FROM projects WHERE published = 1 ORDER BY created_at DESC'
    )
    res.json({
      success: true,
      count: projects.length,
      data: projects
    })
  } catch (error) {
    console.error('Error fetching projects:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении проектов'
    })
  }
}

// Get project by ID
export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params
    const projects = await query(
      'SELECT * FROM projects WHERE id = ? AND published = 1',
      [id]
    )

    if (projects.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Проект не найден'
      })
    }

    res.json({
      success: true,
      data: projects[0]
    })
  } catch (error) {
    console.error('Error fetching project:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении проекта'
    })
  }
}

// Create new project
export const createProject = async (req, res) => {
  try {
    const { title, description, content, image_url, tech_stack, client, project_url } = req.body

    const result = await query(
      `INSERT INTO projects
       (title, description, content, image_url, tech_stack, client, project_url, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [title, description, content, image_url, tech_stack, client, project_url]
    )

    res.status(201).json({
      success: true,
      message: 'Проект успешно создан',
      data: {
        id: result.insertId,
        title
      }
    })
  } catch (error) {
    console.error('Error creating project:', error)
    res.status(500).json({
      success: false,
      error: 'Ошибка при создании проекта'
    })
  }
}
