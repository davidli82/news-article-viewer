import React from 'react';
import { Route, Switch } from 'react-router-dom';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import articles from './articles';
import './styles.css';

const App = () => {
  return (
    <div>
      <Switch>
        <Route exact path="/" render={() => <ArticleList articles={articles} />} />
        <Route path="/article/:id" render={() => <ArticleDetail articles={articles} />} />
      </Switch>
    </div>
  );
};

export default App;
