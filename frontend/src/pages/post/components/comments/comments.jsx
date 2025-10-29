import styled from 'styled-components';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '../../../../components';
import { Comment } from './components';
import { selectUseRole } from '../../../../selectors';
import { addCommentAsync } from '../../../../actions';
import { PROP_TYPE, ROLE } from '../../../../constanst';

const CommentsContainer = ({ className, comments, postId }) => {
    const [newComment, setNewComment] = useState('');
    const dispatch = useDispatch();
    const userRole = useSelector(selectUseRole);

    const onNewCommentAdd = (postId, content) => {
        dispatch(addCommentAsync(postId, content));
        setNewComment('');
    };

    const isGuest = userRole === ROLE.GUEST;
    return (
        <div className={className}>
            {!isGuest && (
                <div className="new-comment">
                    <textarea
                        name="comment"
                        value={newComment}
                        placeholder="Комментарий..."
                        onChange={({ target }) => setNewComment(target.value)}
                    ></textarea>
                    <Icon
                        id="fa-paper-plane"
                        margin="  0 0 0 10px"
                        size="16px"
                        onClick={() => onNewCommentAdd(postId, newComment)}
                    />
                </div>
            )}

            <div className="comments">
                {comments.map((comment) => (
                    <Comment
                        key={comment.id}
                        postId={postId}
                        id={comment.id}
                        author={comment.author}
                        content={comment.content}
                        publishedAt={comment.publishedAt}
                    />
                ))}
            </div>
        </div>
    );
};

export const Comments = styled(CommentsContainer)`
    width: 100%;
    max-width: 580px;
    margin: 0 auto;
    & .new-comment {
        display: flex;
        width: 100%;
        margin: 20px 0 0;
    }

    & .new-comment textarea {
        width: 100%;
        height: 120px;
        font-size: 18px;
        resize: none;
    }
`;

Comments.propTypes = {
    comments: PropTypes.arrayOf(PROP_TYPE.COMMENT),
    postId: PropTypes.string.isRequired,
};
