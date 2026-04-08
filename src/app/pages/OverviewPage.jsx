import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { MapPin, FileText, Users, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cityInfo } from '../data';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const serviceHighlights = [{
  label: 'Transport & Mobility',
  description: 'Public transit, smart traffic updates and city mobility support for daily commuters.'
}, {
  label: 'Utilities & Water',
  description: 'Water supply, energy management, and smart city utilities kept reliable for everyone.'
}, {
  label: 'Emergency Services',
  description: 'Rapid response services for fire, medical and safety support, available 24/7.'
}];

const cityLeaders = [{
  name: 'Sri Rajamohan Reddy',
  title: 'Mayor'
}, {
  name: 'Dr. K. Sudhakar',
  title: 'Commissioner'
}, {
  name: 'Smt. Priya Reddy',
  title: 'Deputy Commissioner'
}, {
  name: 'Mr. Anil Kumar',
  title: 'Public Safety Director'
}, {
  name: 'Ms. Swathi Rao',
  title: 'City Planning Chief'
}];

export function OverviewPage() {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/login');
  };

  return /*#__PURE__*/_jsxs("div", {
    className: "min-h-screen bg-gradient-to-br from-gray-50 to-gray-100",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "bg-gradient-to-r from-[#1A3C6E] to-[#00C2CB] text-white",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "max-w-6xl mx-auto px-4 md:px-6 py-8",
        children: [/*#__PURE__*/_jsx("h1", {
          className: "text-3xl md:text-4xl font-bold mb-2 text-center",
          style: {
            fontFamily: 'Poppins, sans-serif'
          },
          children: "Welcome to Vijayawada SmartCity"
        }), /*#__PURE__*/_jsx("p", {
          className: "text-white/90 text-center",
          children: "Your City, Simplified"
        })]
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "max-w-6xl mx-auto px-4 md:px-6 py-8",
      children: [/*#__PURE__*/_jsx("div", {
        className: "grid gap-6 lg:grid-cols-3",
        children: [/*#__PURE__*/_jsxs(motion.div, {
          className: "rounded-[2rem] p-6 bg-white shadow-2xl border border-gray-200",
          initial: {
            opacity: 0,
            y: 20
          },
          animate: {
            opacity: 1,
            y: 0
          },
          transition: {
            delay: 0.1
          },
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex items-center gap-3 mb-4",
            children: [/*#__PURE__*/_jsx(MapPin, {
              className: "w-8 h-8 text-[#1A3C6E]"
            }), /*#__PURE__*/_jsx("h2", {
              className: "text-2xl font-bold",
              style: {
                fontFamily: 'Poppins, sans-serif'
              },
              children: "City Details"
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "space-y-2 text-sm text-gray-600",
            children: [/*#__PURE__*/_jsxs("p", {
              children: ["Name: ", cityInfo.name]
            }), /*#__PURE__*/_jsxs("p", {
              children: ["Population: ", cityInfo.population]
            }), /*#__PURE__*/_jsxs("p", {
              children: ["Area: ", cityInfo.area]
            }), /*#__PURE__*/_jsxs("p", {
              children: ["Mayor: ", cityInfo.mayor]
            }), /*#__PURE__*/_jsxs("p", {
              children: ["Established: ", cityInfo.established]
            }), /*#__PURE__*/_jsxs("p", {
              children: ["Email: ", cityInfo.email]
            }), /*#__PURE__*/_jsxs("p", {
              children: ["Website: ", cityInfo.website]
            })]
          })]
        }), /*#__PURE__*/_jsxs(motion.div, {
          className: "rounded-[2rem] p-6 bg-white shadow-2xl border border-gray-200",
          initial: {
            opacity: 0,
            y: 20
          },
          animate: {
            opacity: 1,
            y: 0
          },
          transition: {
            delay: 0.2
          },
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex items-center gap-3 mb-4",
            children: [/*#__PURE__*/_jsx(FileText, {
              className: "w-8 h-8 text-[#00C2CB]"
            }), /*#__PURE__*/_jsx("h2", {
              className: "text-2xl font-bold",
              style: {
                fontFamily: 'Poppins, sans-serif'
              },
              children: "Services Overview"
            })]
          }), /*#__PURE__*/_jsx("div", {
            className: "space-y-4 text-sm text-gray-600",
            children: serviceHighlights.map(service => /*#__PURE__*/_jsxs("div", {
              className: "space-y-1",
              children: [/*#__PURE__*/_jsx("p", {
                className: "font-semibold text-gray-900",
                children: service.label
              }), /*#__PURE__*/_jsx("p", {
                children: service.description
              })]
            }, service.label))
          })]
        }), /*#__PURE__*/_jsxs(motion.div, {
          className: "rounded-[2rem] p-6 bg-white shadow-2xl border border-gray-200",
          initial: {
            opacity: 0,
            y: 20
          },
          animate: {
            opacity: 1,
            y: 0
          },
          transition: {
            delay: 0.3
          },
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex items-center gap-3 mb-4",
            children: [/*#__PURE__*/_jsx(Users, {
              className: "w-8 h-8 text-[#FF6B35]"
            }), /*#__PURE__*/_jsx("h2", {
              className: "text-2xl font-bold",
              style: {
                fontFamily: 'Poppins, sans-serif'
              },
              children: "Leaders & Administrators"
            })]
          }), /*#__PURE__*/_jsx("p", {
            className: "text-sm text-gray-600 mb-4",
            children: "Key city leaders and administrators driving planning, public safety, and service delivery."
          }), /*#__PURE__*/_jsx("div", {
            className: "space-y-4 text-sm text-gray-600",
            children: cityLeaders.map(leader => /*#__PURE__*/_jsxs("div", {
              className: "space-y-1",
              children: [/*#__PURE__*/_jsx("p", {
                className: "font-semibold text-gray-900",
                children: leader.name
              }), /*#__PURE__*/_jsx("p", {
                children: leader.title
              })]
            }, leader.name))
          })]
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "text-center mt-8",
        children: /*#__PURE__*/_jsxs(Button, {
          onClick: handleContinue,
          className: "bg-gradient-to-r from-[#00C2CB] to-[#1A3C6E] hover:opacity-90 text-white px-8 py-3 text-lg font-bold",
          children: ["Continue to Login", /*#__PURE__*/_jsx(ChevronRight, {
            className: "ml-2 w-5 h-5"
          })]
        })
      })]
    })]
  });
}