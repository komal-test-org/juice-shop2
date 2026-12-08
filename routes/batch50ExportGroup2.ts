import fs from 'node:fs'
import { type Request, type Response, type NextFunction } from 'express'

export function exportBatchReport11 () {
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

export function exportBatchReport12 () {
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

export function exportBatchReport13 () {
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

export function exportBatchReport14 () {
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

export function exportBatchReport15 () {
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

export function exportBatchReport16 () {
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

export function exportBatchReport17 () {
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

export function exportBatchReport18 () {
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

export function exportBatchReport19 () {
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

export function exportBatchReport20 () {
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
