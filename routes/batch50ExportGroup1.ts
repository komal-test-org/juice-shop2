import fs from 'node:fs'
import { type Request, type Response, type NextFunction } from 'express'

export function exportBatchReport1 () {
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

export function exportBatchReport2 () {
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

export function exportBatchReport3 () {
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

export function exportBatchReport4 () {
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

export function exportBatchReport5 () {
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

export function exportBatchReport6 () {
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

export function exportBatchReport7 () {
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

export function exportBatchReport8 () {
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

export function exportBatchReport9 () {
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

export function exportBatchReport10 () {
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
