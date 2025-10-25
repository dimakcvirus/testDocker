import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';
import { Icon } from '../../../../components';
import { useNavigate } from 'react-router';
import { CLOSE_MODAL, openModal, removePostAsync } from '../../../../actions';
import styled from 'styled-components';
import { checkAccess } from '../../../../utils';
import { selectUseRole } from '../../../../selectors';
import { ROLE } from '../../../../constanst';

const specialPanelContainer = ({ className, id, publishedAt, editButton }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const userRole = useSelector(selectUseRole);
    const onPostRemove = (id) => {
        dispatch(
            openModal({
                text: 'Удалить статью ?',
                onConfirm: () => {
                    dispatch(removePostAsync(id)).then(() => navigate('/'));
                    dispatch(CLOSE_MODAL);
                },
                onCancel: () => dispatch(CLOSE_MODAL),
            }),
        );
    };

    const isAdmin = checkAccess([ROLE.ADMIN], userRole);

    return (
        <div className={className}>
            <div className="published-at">
                {publishedAt && (
                    <Icon
                        inactive={true}
                        id="fa-calendar-days"
                        margin="0 7px 0 0"
                    />
                )}
                {publishedAt}
            </div>
            {isAdmin && (
                <div className="buttons">
                    {editButton}
                    {publishedAt && (
                        <Icon
                            id="fa-trash"
                            margin="0 7px 0 0"
                            onClick={() => onPostRemove(id)}
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export const SpecialPanel = styled(specialPanelContainer)`
    display: flex;
    justify-content: space-between;
    margin: ${({ margin }) => margin};

    & .published-at {
        display: flex;
        align-items: center;
        font-size: 19px;
    }

    & .buttons {
        display: flex;
    }
`;

SpecialPanel.propTypes = {
    id: PropTypes.string.isRequired,
    publishedAt: PropTypes.string.isRequired,
    editButton: PropTypes.node.isRequired,
};
