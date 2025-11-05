    import express from 'express'
    import cors from 'cors'
    import dotenv from 'dotenv'
    import OpenAI from 'openai'

    dotenv.config()

    const app = express()
    app.use(cors())
    app.use(express.json())

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

    const items = {
      '123': {
        name: 'Organic Honey',
        description: 'Raw, unfiltered honey harvested in Georgia. Floral notes, no added sugar.',
        price: '$12.99'
      },
      '124': {
        name: 'Blueberry Jam',
        description: 'Homemade-style blueberry jam with low added sugar.',
        price: '$8.50'
      }
    }

    app.get('/api/item', (req, res) => {
      const { id } = req.query
      const item = items[id] || { name: 'Unknown Item', description: 'No description available.', price: 'N/A' }
      res.json(item)
    })

    app.post('/api/chat', async (req, res) => {
      const { context, question } = req.body
      try {
        const completion = await client.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are an assistant that answers questions about a product using the provided JSON context. If something is not in the context, answer based on general knowledge but clearly say it is not from the product data.'
            },
            {
              role: 'user',
              content: `Product JSON: ${JSON.stringify(context)}

Question: ${question}`
            }
          ]
        })
        const text = completion.choices[0]?.message?.content || 'No response from model.'
        res.json({ text })
      } catch (err) {
        console.error(err)
        res.status(500).json({ text: 'Error calling AI API.' })
      }
    })

    const port = process.env.PORT || 3000
    app.listen(port, () => {
      console.log(`Backend listening on port ${port}`)
    })
