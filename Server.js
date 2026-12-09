
import express from 'express'

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({
      success: true,
          message: 'CareerPilot AI server is running!'
            })
            })

            app.get('/api/jobs', (req, res) => {
              res.json({
                  success: true,
                      message: 'CareerPilot AI job search API',
                          jobs: [],
                              note: 'Live job sources will be connected next.'
                                })
                                })

                                app.listen(PORT, '0.0.0.0', () => {
                                  console.log(`CareerPilot AI server running on port ${PORT}`)
                                  })
                                  