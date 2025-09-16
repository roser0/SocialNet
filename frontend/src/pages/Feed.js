import React from 'react';
import { Container, Typography, Button } from '@mui/material';

import { useEffect, useState } from 'react';
import axios from 'axios';

function Feed() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const userId = 1; // Placeholder, reemplazar por el usuario logueado

  useEffect(() => {
    axios.get('http://localhost:3001/api/posts')
      .then(res => setPosts(res.data))
      .catch(() => setPosts([]));
  }, []);

  const handleCreatePost = () => {
    if (!newPost) return;
    axios.post('http://localhost:3001/api/posts', { user_id: userId, content: newPost })
      .then(() => {
        setNewPost('');
        axios.get('http://localhost:3001/api/posts')
          .then(res => setPosts(res.data));
      });
  };

  return (
    <Container>
      <Typography variant="h3" color="primary" gutterBottom>
        SocialNet Feed
      </Typography>
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={newPost}
          onChange={e => setNewPost(e.target.value)}
          placeholder="¿Qué quieres compartir?"
          style={{ width: '70%', marginRight: 8, padding: 8 }}
        />
        <Button variant="contained" color="secondary" onClick={handleCreatePost}>
          Nuevo Post
        </Button>
      </div>
      {posts.map(post => (
        <div key={post.id} style={{ background: '#fff', marginBottom: 12, padding: 16, borderRadius: 8 }}>
          <Typography variant="subtitle1" color="secondary">{post.username}</Typography>
          <Typography>{post.content}</Typography>
          <Typography variant="caption" color="textSecondary">{new Date(post.created_at).toLocaleString()}</Typography>
        </div>
      ))}
    </Container>
  );
}

export default Feed;
