"use client";

import React, { useState } from 'react';
import { 
  Container, Typography, TextField, Button, 
  Grid, Paper, Box, Table, TableBody, TableCell, TableContainer, TableRow 
} from '@mui/material';

// Define the component outside to prevent unnecessary re-renders
function MatrixTable({ data, highlight }: { data: number[][], highlight?: boolean }) {
  if (!data || data.length === 0) return null;
  return (
    <TableContainer component={Paper} variant="outlined" sx={{ borderColor: highlight ? 'orange' : '#ccc' }}>
      <Table size="small">
        <TableBody>
          {data.map((row, i) => (
            <TableRow key={`row-${i}`}>
              {row.map((cell, j) => (
                <TableCell key={`cell-${i}-${j}`} align="center" sx={{ border: '1px solid #eee', fontWeight: 'bold' }}>
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default function MatrixApp() {
  const [rows, setRows] = useState<number>(4);
  const [cols, setCols] = useState<number>(4);
  const [matrixA, setMatrixA] = useState<number[][]>([]);
  const [matrixB, setMatrixB] = useState<number[][]>([]);
  const [resultMatrix, setResultMatrix] = useState<number[][]>([]);
  const [showMatrices, setShowMatrices] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleGenerate = () => {
    if (rows < 1 || cols < 1) return;
    
    const a = Array.from({ length: rows }, (_, i) =>
      Array.from({ length: cols }, (_, j) => i + j)
    );
    const b = Array.from({ length: rows }, (_, i) =>
      Array.from({ length: cols }, (_, j) => i * j)
    );
    
    setMatrixA(a);
    setMatrixB(b);
    setShowMatrices(true);
    setShowResult(false);
  };

  const handleAdd = () => {
    const res = matrixA.map((row, i) =>
      row.map((val, j) => val + matrixB[i][j])
    );
    setResultMatrix(res);
    setShowResult(true);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center', bgcolor: '#fafafa' }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom color="primary">
          Matrix Calculator
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
          <TextField 
            label="Row" 
            type="number" 
            size="small"
            value={rows} 
            onChange={(e) => setRows(Math.max(1, parseInt(e.target.value) || 0))} 
            sx={{ width: 100 }}
          />
          <TextField 
            label="Column" 
            type="number" 
            size="small"
            value={cols} 
            onChange={(e) => setCols(Math.max(1, parseInt(e.target.value) || 0))} 
            sx={{ width: 100 }}
          />
          <Button variant="contained" onClick={handleGenerate}>Generate</Button>
        </Box>

        {showMatrices && (
          /* Ensure 'container' and 'item' props are correctly typed */
          <Grid container spacing={2} alignItems="center" justifyContent="center">
            <Grid item xs={12} md={3.5}>
              <Typography variant="caption" display="block" color="success.main" sx={{ mb: 1 }}>cell = i + j</Typography>
              <MatrixTable data={matrixA} />
            </Grid>

            <Grid item xs={12} md={0.5} sx={{ textAlign: 'center' }}>
              <Typography variant="h4">+</Typography>
            </Grid>

            <Grid item xs={12} md={3.5}>
              <Typography variant="caption" display="block" color="error.main" sx={{ mb: 1 }}>cell = i * j</Typography>
              <MatrixTable data={matrixB} />
            </Grid>

            <Grid item xs={12} md={1} sx={{ textAlign: 'center' }}>
              <Button variant="outlined" size="small" onClick={handleAdd}>Add Matrix</Button>
            </Grid>

            {showResult && (
              <Grid item xs={12} md={3.5}>
                <Typography variant="caption" display="block" color="primary" sx={{ mb: 1 }}>Result</Typography>
                <MatrixTable data={resultMatrix} highlight />
              </Grid>
            )}
          </Grid>
        )}
      </Paper>
    </Container>
  );
}