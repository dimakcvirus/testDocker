import PropTypes from 'prop-types';
import styled from 'styled-components';

const TableRowContainer = ({ children, className }) => (
    <div className={className}> {children}</div>
);

export const TableRow = styled(TableRowContainer)`
    display: flex;
    align-items: center;
    border: ${({ border }) => (border ? '1px solid #000;' : 'none')};
    flex-wrap: wrap;

    & > div {
        display: flex;
        padding: 0 10px;
    }

    & .login-column {
        flex-basis: 150px;
        flex-grow: 1;
    }
    & .registered-at-column {
        flex-basis: 150px;
        flex-grow: 1;
    }
    & .role-column {
        flex-basis: 150px;
        flex-grow: 1;
    }
`;

TableRow.propTypes = {
    children:PropTypes.node.isRequired,
}
