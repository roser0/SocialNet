import React from 'react';
import { Container, Typography } from '@mui/material';

function Messages() {
  return (
    <Container>
      <Typography variant="h4" color="primary" gutterBottom>
        Mensajes Privados
      </Typography>
      {/* Lista de conversaciones y mensajes */}
    </Container>
  );
}

export default Messages;
