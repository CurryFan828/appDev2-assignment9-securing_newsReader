import React, { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

// ⚠️ SECURITY ISSUE: This context is shared globally with no user authentication
// All users see the same saved articles!
const ArticlesContext = createContext();

export function ArticlesProvider({ children }) {
  const [savedArticles, setSavedArticles] = useState({});
  const { user } = useAuth();

  // Save article function - now scoped to current user
  const saveArticle = (article) => {
    if (!user) return; // do nothing if no user is logged in

    setSavedArticles(prev => {
      // Get the current user's saved articles, or empty array if none
      const userArticles = prev[user.username] || [];

      // Prevent duplicate articles for this user
      if (userArticles.find(a => a.url === article.url)) {
        return prev;
      }

      // Update only this user's articles, keep others unchanged
      return {
        ...prev,
        [user.username]: [...userArticles, article],
      };
    });
  };

  // Remove article function - also scoped to current user
  const removeArticle = (url) => {
    if (!user) return;

    setSavedArticles(prev => {
      const userArticles = prev[user.username] || [];

      // Remove the article from current user's array
      return {
        ...prev,
        [user.username]: userArticles.filter(a => a.url !== url),
      };
    });
  };

  // Check if an article is saved for the current user
  const isArticleSaved = (url) => {
    if (!user) return false;

    const userArticles = savedArticles[user.username] || [];
    return userArticles.some(a => a.url === url);
  };


  // Create a getUserArticles function to retrieve only the current user's saved articles
  const getUserSavedArticles = () => {
    if (!user) return []; // No user logged in → return empty array
    return savedArticles[user.username] || []; // Return this user's saved articles or empty array
  };

  const getAllUserArticles = () => {
    // Returns the entire object with all users' saved articles
    // e.g. { Isaac: [...], Alex: [...] }
    return savedArticles;
  };

  return (
    <ArticlesContext.Provider 
      value={{ 
        savedArticles, 
        saveArticle, 
        removeArticle, 
        isArticleSaved,
        getUserSavedArticles,
        getAllUserArticles
      }}
    >
      {children}
    </ArticlesContext.Provider>
  );
};

export const useArticles = () => {
  const context = useContext(ArticlesContext);
  if (!context) {
    throw new Error('useArticles must be used within ArticlesProvider');
  }
  return context;
};