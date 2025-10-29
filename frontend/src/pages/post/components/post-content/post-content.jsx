import PropTypes from 'prop-types';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { H2, Icon } from '../../../../components';
import { SpecialPanel } from '../special-panel/special-panel';
import { PROP_TYPE } from '../../../../constanst';

const PostContentContainer = ({
    className,
    post: { id, title, imageUrl, content, publishedAt },
}) => {
    const navigate = useNavigate();
    return (
        <div className={className}>
            <img src={imageUrl} alt={title} />
            <H2>{title}</H2>
            <SpecialPanel
                id={id}
                publishedAt={publishedAt}
                margin="-20px 0 20px"
                editButton={
                    <Icon
                        id="fa-pen-to-square"
                        margin=" 0 10px 0 10px"
                        onClick={() => navigate(`/post/${id}/edit`)}
                    />
                }
            />
            <div className="post-text">{content}</div>
        </div>
    );
};

export const PostContent = styled(PostContentContainer)`
    & img {
        float: left;
        margin: 0 20px 10px 0;
    }

    & .post-text {
        fonst-size: 18px;
        white-space: pre-line;
    }

    @media (max-width: 768px) {
        & img {
            float: none;
            width: 100%;
            margin: 0 0 10px 0;
        }
    }
`;

PostContent.propTypes = {
    post: PROP_TYPE.POST.isRequired,
}
