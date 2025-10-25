import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import { Error } from '../error/error.jsx';
import { selectUseRole } from '../../selectors/index.js';
import { checkAccess } from '../../utils/index.js';
import { ERROR, PROP_TYPE } from '../../constanst/index.js';

export const PrivateContent = ({ children, access, serverError = null }) => {
    const useRole = useSelector(selectUseRole);

    const accessError = checkAccess(access, useRole)
        ? null
        : ERROR.ACCESS_DENIED;
    const error = serverError || accessError;

    return error ? <Error error={error} /> : children;
};

PrivateContent.propTypes = {
    children: PropTypes.node.isRequired,
    access: PropTypes.arrayOf(PROP_TYPE.ROLE).isRequired,
    serverError: PROP_TYPE.ERROR,
};
