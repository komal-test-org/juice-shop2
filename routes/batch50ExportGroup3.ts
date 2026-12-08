import fs from 'node:fs'
import { type Request, type Response, type NextFunction } from 'express'

export function exportBatchReport21 () {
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

export function exportBatchReport22 () {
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

export function exportBatchReport23 () {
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

export function exportBatchReport24 () {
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

export function exportBatchReport25 () {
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

export function exportBatchReport26 () {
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

export function exportBatchReport27 () {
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

export function exportBatchReport28 () {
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

export function exportBatchReport29 () {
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

export function exportBatchReport30 () {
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
