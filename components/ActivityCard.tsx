import React from 'react';
import Icon from './Icon';

interface ActivityCardProps {
    iconName: string;
    title: string;
    description: string;
    children: React.ReactNode;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ iconName, title, description, children }) => {
    return (
        <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-[#f9a826] transition-all duration-300 ease-in-out hover:transform hover:-translate-y-1 hover:shadow-lg" data-aos="fade-up">
            <div className="flex items-center mb-4">
                <Icon name={iconName} className="text-yellow-500 mr-3" />
                <h4 className="text-lg font-semibold text-yellow-600">{title}</h4>
            </div>
            <p className="mb-6 text-gray-700">{description}</p>
            <div className="bg-white rounded-lg p-6 shadow-md">
                {children}
            </div>
        </div>
    );
};

export default ActivityCard;