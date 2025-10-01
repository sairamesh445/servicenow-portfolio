import React from 'react';
import { personalInfo, experience as experienceData, education as educationData, certifications as certificationsData, projects as projectsData } from '../data/mockData';
import { ExternalLink, Mail, Phone, Github, Linkedin } from 'lucide-react';
import ListView from './ListView';
import FormView from './FormView';

const MainContent = ({ currentView, selectedRecord, onRecordSelect, onBackToList }) => {
  const renderContent = () => {
    if (currentView === 'form' && selectedRecord) {
      return <FormView record={selectedRecord} onBack={onBackToList} />;
    }
  
    if (currentView && currentView !== 'dashboard') {
      return <ListView table={currentView} onRecordSelect={onRecordSelect} />;
    }
  
    // Default Dashboard View
    return (
      <div className="text-white">
        {/* Hero Section */}
        <div className="text-center py-6 sm:py-10 lg:py-12 bg-gray-800/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            {/* Profile Image */}
            <div className="mb-4 sm:mb-6">
              <img 
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                className="w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full mx-auto border-2 sm:border-4 border-white/40 shadow-2xl backdrop-blur-sm bg-white/10 object-cover object-center"
              />
            </div>

            {/* Name and Title */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 sm:mb-3 text-white px-2">
              {personalInfo.name}
            </h1>
            <h2 className="text-base sm:text-lg lg:text-xl text-white/80 px-2 flex items-center justify-center gap-2">
              <span>{personalInfo.title}</span>
            </h2>
            <p className="text-white/80 text-xs sm:text-sm px-2 mt-2 whitespace-pre-line max-w-2xl mx-auto">
              {personalInfo.summary}
            </p>
            <div className="mt-3">
              <a
                href={personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sky-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-sky-600 transition-colors inline-flex items-center gap-2 text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M15 3h6v6"></path>
                  <path d="M10 14 21 3"></path>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a 2 2 0 0 1-2-2V8a 2 2 0 0 1 2-2h6"></path>
                </svg>
                <span>View Resume</span>
              </a>
            </div>
          </div>
        </div>
 
        {/* Two Cards Section */}
        <section className="bg-white py-10 sm:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-xs uppercase tracking-wide text-gray-500">Go further</p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-gray-900 mt-2">ServiceNow Certifications</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200">
                <div className="bg-white">
                  <img
                    src={`${process.env.PUBLIC_URL}/csa.png`}
                    alt="Certified System Administrator"
                    className="w-full h-auto object-contain block"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-gray-900 font-semibold text-lg">Certified System Administrator</h4>
                  <p className="text-gray-600 text-sm mt-2">Click View Credential to see the Credential</p>
                  <div className="mt-4">
                    <a
                      href="https://drive.google.com/file/d/12vWh8HN7PI4-E8lmcy26Z2sX2Vbp_b-R/view?usp=drive_link"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M15 3h6v6"></path>
                        <path d="M10 14 21 3"></path>
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a 2 2 0 0 1-2-2V8a 2 2 0 0 1 2-2h6"></path>
                      </svg>
                      <span>View Credential</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200">
                <div className="bg-white">
                  <img
                    src={`${process.env.PUBLIC_URL}/cad.png`}
                    alt="Certified Application Developer"
                    className="w-full h-auto object-contain block"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-gray-900 font-semibold text-lg">Certified Application Developer</h4>
                  <p className="text-gray-600 text-sm mt-2">Click View Credential to see the Credential</p>
                  <div className="mt-4">
                    <a
                      href="https://drive.google.com/file/d/1JwuiooHMWknS6jiYYeLhUP1cnNbN_x3E/view?usp=drive_link"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm px-3 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M15 3h6v6"></path>
                        <path d="M10 14 21 3"></path>
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a 2 2 0 0 1-2-2V8a 2 2 0 0 1 2-2h6"></path>
                      </svg>
                      <span>View Credential</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    );
  };

  return (
    <div className={`w-full ${currentView !== 'dashboard' ? 'h-full' : ''}`}>
      {renderContent()}
    </div>
  );
};

export default MainContent;