import styled from 'styled-components';
import { useLayoutEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { H2, Icon, Input } from '../../../../components';
import { SpecialPanel } from '../special-panel/special-panel';
import { sanitizeContent } from './utils';
import { savePostAsync } from '../../../../actions';
import { PROP_TYPE } from '../../../../constanst';

const PostFormContainer = ({
    className,
    post: { id, title, imageUrl, content, publishedAt },
}) => {
    const [imageUrlValue, setImageUrlValue] = useState(imageUrl);
    const [titleValue, setTitleValue] = useState(title);
    const contentRef = useRef(null);

    useLayoutEffect(() => {
        setImageUrlValue(imageUrl);
        setTitleValue(title);
    }, [imageUrl, title]);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const onSave = () => {
        const newContent = sanitizeContent(contentRef.current.innerHTML);

        dispatch(
            savePostAsync(id, {
                imageUrl: imageUrlValue,
                title: titleValue,
                content: newContent,
            }),
        ).then(({ id }) => navigate(`/post/${id}`));
    };
    const onImageChange = ({ target }) => setImageUrlValue(target.value);
    const onTitleChange = ({ target }) => setTitleValue(target.value);
    return (
        <div className={className}>
            <Input
                value={imageUrlValue}
                placeholder="Изображение..."
                onChange={onImageChange}
            />
            <Input
                value={titleValue}
                placeholder="Заголовок..."
                onChange={onTitleChange}
            />

            <SpecialPanel
                id={id}
                publishedAt={publishedAt}
                margin="20px 0"
                editButton={<Icon id="fa-floppy-disk" onClick={onSave} />}
            />
            <div
                ref={contentRef}
                contentEditable={true}
                suppressContentEditableWarning={true}
                className="post-text"
            >
                {content}
            </div>
        </div>
    );
};

export const PostForm = styled(PostFormContainer)`
    & img {
        float: left;
        margin: 0 20px 10px 0;
    }

    & .post-text {
        fonst-size: 18px;
        white-space: pre-line;
        border: 1px solid #000;
        min-width: 80px;
        white-space: pre-line;
    }
`;

PostForm.propTypes = {
    post: PROP_TYPE.POST.isRequired,
};
