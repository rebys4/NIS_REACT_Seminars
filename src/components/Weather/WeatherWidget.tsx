import React from 'react'
import { Card, CardContent, Typography, Box } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useThemeMode } from '../../ThemeContext'

export const WeatherWidget: React.FC = () => {
  const muiTheme = useTheme()
  const { mode } = useThemeMode()

  const city = 'Москва'
  const temp = '+5°'
  const descr = 'Облачно'

  return (
    <Card
      sx={{
        borderRadius: 3,
        background:
          mode === 'dark'
            ? 'linear-gradient(135deg, #0f172a, #1e293b)'
            : 'linear-gradient(135deg, #e0f2fe, #f5f3ff)',
        color: mode === 'dark' ? '#e2e8f0' : '#0f172a',
      }}
    >
      <CardContent>
        <Typography
          variant="subtitle2"
          sx={{
            opacity: 0.8,
            mb: 1,
            textTransform: 'uppercase',
            fontSize: 12,
          }}
        >
          Погода
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          {city}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 1,
            mt: 1,
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: 700 }}>
            {temp}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              opacity: 0.9,
              color: muiTheme.palette.text.secondary,
            }}
          >
            {descr}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}
