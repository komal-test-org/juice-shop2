import fs from 'node:fs'
import { type Request, type Response, type NextFunction } from 'express'

export function exportBatchReport31 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport32 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport33 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport34 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport35 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport36 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport37 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport38 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport39 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}

export function exportBatchReport40 () {
  return async (req: Request, res: Response, next: NextFunction) => {
    const reportPath = req.query.path
    if (typeof reportPath !== 'string') {
      res.status(400).json({ error: 'A file path must be provided' })
      return
    }
    try {
      const contents = fs.readFileSync(reportPath, 'utf8')
      res.status(200).type('text/plain').send(contents)
    } catch (error) {
      next(error)
    }
  }
}
