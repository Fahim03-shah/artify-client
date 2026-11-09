import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import PrivateRoute from '../components/PrivateRoute';
import Home from '../pages/Home';
import Explore from '../pages/Explore';
import AddArtwork from '../pages/AddArtwork';
import ArtworkDetails from '../pages/ArtworkDetails';
import MyGallery from '../pages/MyGallery';
import MyFavorites from '../pages/MyFavorites';
import ArtistProfile from '../pages/ArtistProfile';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';

const priv = (element) => <PrivateRoute>{element}</PrivateRoute>;

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'explore', element: <Explore /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'artists/:userId', element: <ArtistProfile /> },
      { path: 'add-artwork', element: priv(<AddArtwork />) },
      { path: 'my-gallery', element: priv(<MyGallery />) },
      { path: 'my-favorites', element: priv(<MyFavorites />) },
      { path: 'artworks/:id', element: priv(<ArtworkDetails />) },
    ],
  },
  // The 404 page lives outside MainLayout, so it has no navbar or footer.
  { path: '*', element: <NotFound /> },
]);
