import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { isValidObjectId } from 'mongoose';
import Project from '../models/Project';

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
export const getProjects = asyncHandler(async (req: Request, res: Response) => {
  const projects = await Project.find({}).sort({ order: 1, createdAt: -1 });
  res.json(projects);
});

// @desc    Create a project
// @route   POST /api/projects
// @access  Private
export const createProject = asyncHandler(async (req: Request, res: Response) => {
  const { title, description, tech, link } = req.body;
  const image = req.file?.path;

  if (!image) {
    res.status(400);
    throw new Error('Image is required');
  }

  // tech might come as a comma-separated string if sent via FormData
  const techArray = Array.isArray(tech) ? tech : (typeof tech === 'string' ? tech.split(',').map(t => t.trim()) : []);

  const project = new Project({
    title,
    description,
    tech: techArray,
    image,
    link,
  });

  const createdProject = await project.save();
  res.status(201).json(createdProject);
});

// @desc    Save the display order of projects
// @route   PUT /api/projects/order
// @access  Private
export const reorderProjects = asyncHandler(async (req: Request, res: Response) => {
  const ids = req.body?.ids;

  if (!Array.isArray(ids) || !ids.length || !ids.every((id) => typeof id === 'string' && isValidObjectId(id))) {
    res.status(400);
    throw new Error('ids must be a list of project ids');
  }

  await Project.bulkWrite(
    ids.map((id, order) => ({ updateOne: { filter: { _id: id }, update: { $set: { order } } } })),
    { timestamps: false }
  );
  res.json({ message: 'Order saved' });
});

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private
export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  const { title, description, tech, link } = req.body;
  const image = req.file?.path;

  const project = await Project.findById(req.params.id);

  if (project) {
    project.title = title || project.title;
    project.description = description || project.description;
    project.link = link || project.link;
    
    if (tech) {
      project.tech = Array.isArray(tech) ? tech : (typeof tech === 'string' ? tech.split(',').map(t => t.trim()) : project.tech);
    }

    if (image) {
      project.image = image;
    }

    const updatedProject = await project.save();
    res.json(updatedProject);
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private
export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await Project.findById(req.params.id);

  if (project) {
    await project.deleteOne();
    res.json({ message: 'Project removed' });
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});
