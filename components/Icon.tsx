import React from 'react';

interface IconProps extends React.HTMLAttributes<HTMLElement> {
    name: string;
}

const Icon: React.FC<IconProps> = ({ name, ...props }) => {
    return <i data-feather={name} {...props}></i>;
};

export default Icon;