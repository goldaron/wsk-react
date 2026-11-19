import PropTypes from 'prop-types';
import {Navigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

// Suojattu reitti: jos käyttäjä ei ole kirjautunut sisään (!user), ohjataan takaisin etusivulle
const ProtectedRoute = ({children}) => {
  const {user} = useUserContext();

  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node,
};

export default ProtectedRoute;
