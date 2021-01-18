import {
    BrowserRouter as Router,
    Switch,
    Route,
    Link
  } from "react-router-dom";
  
  import Home from '../components/Home';
  import PinnedMessages from '../components/PinnedMessages';
  import Tasks from '../components/Tasks';
  import Charts from '../components/Charts';
  import Download from '../components/Download';
  import Settings from '../components/Settings';
  
  export default function LeftNavigation() {
    return (
      <Router>
        <div>
          <nav>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/pinned">Pinned Messages</Link>
              </li>
              <li>
                <Link to="/tasks">Tasks</Link>
              </li>
              <li>
                <Link to="/charts">Chart</Link>
              </li>
              <li>
                <Link to="/download">Download</Link>
              </li>
              <li>
                <Link to="/settings">Settings</Link>
              </li>
            </ul>
          </nav>
          <Switch>
            <Route path="/pinned">
              <PinnedMessages />
            </Route>
            <Route path="/tasks">
              <Tasks />
            </Route>
            <Route path="/charts">
              <Charts />
            </Route>
            <Route path="/download">
              <Download />
            </Route>
            <Route path="/settings">
              <Settings />
            </Route>
            <Route path="/">
              <Home />
            </Route>
          </Switch>
        </div>
      </Router>
    );
  }