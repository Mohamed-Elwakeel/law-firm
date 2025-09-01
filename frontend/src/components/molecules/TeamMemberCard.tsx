'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Linkedin, X, ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { TeamMemberData } from '@/lib/api/team';

interface TeamMemberCardProps {
  member: TeamMemberData;
  locale: string;
}

const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const t = useTranslations('team');

  const handleContactClick = (type: 'email' | 'phone' | 'linkedin', value: string) => {
    switch (type) {
      case 'email':
        window.open(`mailto:${value}`, '_blank');
        break;
      case 'phone':
        window.open(`tel:${value}`, '_blank');
        break;
      case 'linkedin':
        window.open(value, '_blank', 'noopener,noreferrer');
        break;
    }
  };

  return (
    <>
      <motion.div
        layout
        className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group cursor-pointer"
        onClick={() => setIsExpanded(true)}
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {/* Profile Image */}
        <div className="relative h-64 bg-gray-200 overflow-hidden">
          {member.image?.url && !imageError ? (
            <Image
              src={member.image.url}
              alt={member.image.alternativeText || member.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImageError(true)}
              priority={false}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full bg-brown-100 text-brown-600">
              <div className="w-20 h-20 rounded-full bg-brown-200 flex items-center justify-center text-2xl font-bold">
                {member.name.charAt(0)}
              </div>
            </div>
          )}
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              className="text-white text-center"
            >
              <ChevronDown className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm font-medium">{t('viewProfile') || 'View Profile'}</p>
            </motion.div>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brown-600 transition-colors">
            {member.name}
          </h3>
          <p className="text-brown-600 font-medium mb-3">
            {member.title}
          </p>
          
          {/* Specialization Tags */}
          {member.specializations && (
            <div className="flex flex-wrap gap-2 mb-4">
              {member.specializations.split(',').map((spec, index) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs font-medium bg-brown-50 text-brown-700 rounded-full"
                >
                  {spec.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Quick Contact Icons */}
          <div className="flex space-x-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleContactClick('email', member.email);
              }}
              className="p-2 text-gray-400 hover:text-brown-600 hover:bg-brown-50 rounded-full transition-colors"
              title={`Email ${member.name}`}
            >
              <Mail className="w-4 h-4" />
            </button>
            
            {member.phone && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleContactClick('phone', member.phone!);
                }}
                className="p-2 text-gray-400 hover:text-brown-600 hover:bg-brown-50 rounded-full transition-colors"
                title={`Call ${member.name}`}
              >
                <Phone className="w-4 h-4" />
              </button>
            )}
            
            {member.linkedinUrl && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleContactClick('linkedin', member.linkedinUrl!);
                }}
                className="p-2 text-gray-400 hover:text-brown-600 hover:bg-brown-50 rounded-full transition-colors"
                title={`${member.name} on LinkedIn`}
              >
                <Linkedin className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative">
                <div className="h-48 bg-gray-200 overflow-hidden">
                  {member.image?.url && !imageError ? (
                    <Image
                      src={member.image.url}
                      alt={member.image.alternativeText || member.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 640px"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-brown-100 text-brown-600">
                      <div className="w-24 h-24 rounded-full bg-brown-200 flex items-center justify-center text-3xl font-bold">
                        {member.name.charAt(0)}
                      </div>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => setIsExpanded(false)}
                  className="absolute top-4 right-4 p-2 bg-black/20 text-white rounded-full hover:bg-black/40 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h2>
                <p className="text-brown-600 font-medium mb-4">
                  {member.title}
                </p>
                
                {/* Specialization */}
                {member.specializations && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      {t('specialization') || 'Specialization'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {member.specializations.split(',').map((spec, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-sm font-medium bg-brown-50 text-brown-700 rounded-full"
                        >
                          {spec.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bio */}
                {member.biography && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">
                      {t('about') || 'About'}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {member.biography}
                    </p>
                  </div>
                )}

                {/* Contact Information */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                    {t('contact') || 'Contact'}
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleContactClick('email', member.email)}
                      className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors w-full text-left"
                    >
                      <Mail className="w-4 h-4 text-brown-600" />
                      <span className="text-gray-700">{member.email}</span>
                    </button>
                    
                    {member.phone && (
                      <button
                        onClick={() => handleContactClick('phone', member.phone!)}
                        className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors w-full text-left"
                      >
                        <Phone className="w-4 h-4 text-brown-600" />
                        <span className="text-gray-700">{member.phone}</span>
                      </button>
                    )}
                    
                    {member.linkedinUrl && (
                      <button
                        onClick={() => handleContactClick('linkedin', member.linkedinUrl!)}
                        className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors w-full text-left"
                      >
                        <Linkedin className="w-4 h-4 text-brown-600" />
                        <span className="text-gray-700">LinkedIn Profile</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TeamMemberCard;