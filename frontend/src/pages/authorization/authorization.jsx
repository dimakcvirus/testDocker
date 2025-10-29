import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import styled from 'styled-components';
import { useEffect, useState } from 'react';
import { useDispatch, useStore, useSelector } from 'react-redux';
import { AuthFormError, Button, H2, Input } from '../../components';
import { useResetForm } from '../../hooks';
import { Link, Navigate } from 'react-router-dom';
import { ACTION_TYPE, setUser } from '../../actions';
import { selectUseRole } from '../../selectors';
import { ROLE } from '../../constanst';
import { request } from '../../utils/request';

const authFormSchema = yup.object().shape({
    login: yup
        .string()
        .required('Заполните логин')
        .matches(/^\w+$/, 'Не верный логин. Допускаются только буквы и цифры')
        .min(3, 'Не верный логин. Минимум 3 символа')
        .max(15, 'Не верный логин. Максимум 15 символов'),
    password: yup
        .string()
        .required('Заполните пароль')
        .matches(
            /^[\w#%]+$/,
            'Неверно заполнен пароль. Допускаются буквы цифры и знаки # % ',
        )
        .min(6, 'Не верный пароль. Минимум 6 символа')
        .max(30, 'Не верный пароль. Максимум 15 символов'),
});

const StyledLink = styled(Link)`
    text-align: center;
    text-decoration: underline;
    margin: 20px 0;
    font-size: 18px;
    text-al
`;

const AuthorizationContainer = ({ className }) => {
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            login: '',
            password: '',
        },
        resolver: yupResolver(authFormSchema),
    });

    const [serverError, setServerError] = useState(null);

    const dispatch = useDispatch(); //— это хук из React-Redux, который даёт доступ к функции dispatch из Redux store.
    //В Redux есть store — единый объект, где хранится состояние приложения.
    //Чтобы изменить это состояние, нельзя просто напрямую его менять — нужно отправить action (объект с типом и данными).
    //Делается это с помощью dispatch.

    const roleId = useSelector(selectUseRole);

    useResetForm(reset);
    const onSubmit = ({ login, password }) => {
        request('/login', 'POST', { login, password }).then(
            ({ error, user }) => {
                if (error) {
                    setServerError(`Ошибка запроса:${error}`);
                    return;
                }
                dispatch(setUser(user));
                sessionStorage.setItem('userData', JSON.stringify(user));
            },
        );
    };

    const formError = errors?.login?.message || errors?.password?.message;
    const errorMessage = formError || serverError;

    if (roleId !== ROLE.GUEST) {
        return <Navigate to="/" />;
    }

    return (
        <div className={className}>
            <H2>Авторизация</H2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                    type="text"
                    placeholder="Логин..."
                    {...register('login', {
                        onChange: () => setServerError(null),
                    })}
                />
                <Input
                    type="password"
                    placeholder="Пароль..."
                    {...register('password', {
                        onChange: () => setServerError(null),
                    })}
                />
                <Button type="submit" disabled={!!formError}>
                    Авторизоватся
                </Button>
                {errorMessage && <AuthFormError>{errorMessage}</AuthFormError>}
                <StyledLink to="/register">Регистрация</StyledLink>
            </form>
        </div>
    );
};

export const Authorization = styled(AuthorizationContainer)`
    display: flex;
    align-items: center;
    flex-direction: column;

    & > form {
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 260px;
    }
`;
