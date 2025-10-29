import styled from 'styled-components';
import { Comments, PostContent, PostForm } from './components';
import { Error, PrivateContent } from '../../components';
import { useMatch, useParams } from 'react-router-dom';
import { useEffect, useLayoutEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RESET_POST_DATA, loadPostAsync } from '../../actions';
import { selectPost, selectUseRole } from '../../selectors';
import { ROLE } from '../../constanst';

const PostContainer = ({ className }) => {
    const [error, setError] = useState(null);
    const dispatch = useDispatch();
    const params = useParams();
    const isCreating = !!useMatch('/post');
    const [isLoading, setIsLoading] = useState(true);
    const isEditing = !!useMatch('/post/:id/edit');
    const post = useSelector(selectPost);

    useLayoutEffect(() => {
        dispatch(RESET_POST_DATA);
    }, [dispatch, isCreating]);

    useEffect(() => {
        if (isCreating) {
            setIsLoading(false);
            return;
        }
        dispatch(loadPostAsync(params.id)).then((postData) => {
            setError(postData.error);
            setIsLoading(false);
        });
    }, [dispatch, params.id, isCreating]);

    if (isLoading) {
        return null;
    }

    const SpecificPostPage =
        isCreating || isEditing ? (
            <PrivateContent access={[ROLE.ADMIN]} serverError={error}>
                <div className={className}>
                    <PostForm post={post} />
                </div>
            </PrivateContent>
        ) : (
            <div className={className}>
                <PostContent post={post} />

                <Comments comments={post.comments} postId={post.id} />
            </div>
        );

    return error ? <Error error={error} /> : SpecificPostPage;
};

export const Post = styled(PostContainer)`
    margin: 40px 0px;
    padding: 0px 80px;

    @media (max-width: 768px) {
        padding: 0 20px;
    }
`;
