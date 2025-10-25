import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Icon } from '../../../../../../components';
import {
    openModal,
    CLOSE_MODAL,
    removeCommentAsync,
} from '../../../../../../actions';
import { useDispatch, useSelector } from 'react-redux';
import { selectUseRole } from '../../../../../../selectors';
import { ROLE } from '../../../../../../constanst';

const CommentContainer = ({
    className,
    postId,
    id,
    author,
    publishedAt,
    content,
}) => {
    const dispatch = useDispatch();
    const userRole = useSelector(selectUseRole);

    const onCommentRemove = (id) => {
        dispatch(
            openModal({
                text: 'Удалить комментарий ?',
                onConfirm: () => {
                    dispatch(removeCommentAsync(postId, id));
                    dispatch(CLOSE_MODAL);
                },
                onCancel: () => dispatch(CLOSE_MODAL),
            }),
        );
    };

    const isAdminOrModerator = [ROLE.ADMIN, ROLE.MODERATOR].includes(userRole);

    return (
        <div className={className}>
            <div className="comment">
                <div className="information-panel">
                    <div className="author">
                        <Icon
                            id="fa-user"
                            inactive={true}
                            size="18px"
                            margin="0 10px 0 0"
                        />
                        {author}
                    </div>
                    <div className="publishedAt">
                        <Icon
                            id="fa-calendar-days"
                            inactive={true}
                            size="18px"
                            margin=" 0 10px 0 0"
                        />
                        {publishedAt}
                    </div>
                </div>
                <div className="comment-text">{content}</div>
            </div>
            {isAdminOrModerator && (
                <Icon
                    id="fa-trash"
                    size="21x"
                    margin="0 0 0 10px"
                    onClick={() => onCommentRemove(id)}
                />
            )}
        </div>
    );
};

export const Comment = styled(CommentContainer)`
    display: flex;
    width: 100%;
    margin-top: 10px;

    & .comment {
        width: 100%;
        padding: 5px 10px;
        border: 1px solid #000;
    }

    & .information-panel {
        display: flex;
        justify-content: space-between;
    }

    & .author {
        display: flex;
    }

    & .publishedAt {
        display: flex;
    }

    & .comment-text {
        padding: 5px;
    }
`;

Comment.propTypes = {
    postId: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    author: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    publishedAt: PropTypes.string.isRequired,
};
