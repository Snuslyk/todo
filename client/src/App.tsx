import React from 'react';
import { Container, Stack, Box } from '@mui/material';
import Header from './components/Header';
import SortBar from './components/SortBar';
import TaskForm from './features/tasks/TaskForm';
import TaskList from './features/tasks/TaskList';
import Pagination from './components/Pagination';

export default function App() {
  return (
    <>
      <Container maxWidth="lg">
          <Header />
      </Container>
      <Container maxWidth="lg" sx={{ py: 2 }}>
        <Stack spacing={2}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { md: 'minmax(260px, 0.9fr) 1.6fr' }, gap: 2 }}>
            <SortBar />
            <TaskForm />
          </Box>
          <TaskList />
          <Pagination />
        </Stack>
      </Container>
    </>
  );
}
