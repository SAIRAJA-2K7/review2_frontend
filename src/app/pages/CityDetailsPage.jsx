import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { MapPin, Globe2, Info, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { cityInfo } from '../data';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function CityDetailsPage() {
  const navigate = useNavigate();

  return /*#__PURE__*/_jsxs("div", {
    className: "min-h-screen bg-gray-50",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "bg-gradient-to-r from-[#1A3C6E] to-[#00C2CB] text-white py-8",
      children: [/*#__PURE__*/_jsx("div", {
        className: "max-w-6xl mx-auto px-4 md:px-6",
        children: /*#__PURE__*/_jsxs("div", {
          className: "flex flex-col md:flex-row items-start justify-between gap-4",
          children: [/*#__PURE__*/_jsx("div", {
            children: /*#__PURE__*/_jsxs("div", {
              className: "space-y-3",
              children: [/*#__PURE__*/_jsx("h1", {
                className: "text-4xl md:text-5xl font-bold",
                style: {
                  fontFamily: 'Poppins, sans-serif'
                },
                children: "City Details & Map"
              }), /*#__PURE__*/_jsx("p", {
                className: "text-white/90 max-w-2xl",
                children: "Explore Vijayawada's key city facts and see the city on an interactive map before signing in."
              })]
            })
          }), /*#__PURE__*/_jsx(Button, {
            onClick: () => navigate('/login'),
            className: "bg-white text-[#1A3C6E] hover:bg-white/90 shadow-lg",
            children: /*#__PURE__*/_jsxs("span", {
              className: "inline-flex items-center gap-2",
              children: ["Proceed to Login", /*#__PURE__*/_jsx(ChevronRight, {
                className: "w-4 h-4"
              })]
            })
          })]
        })
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "max-w-6xl mx-auto px-4 md:px-6 py-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "space-y-6",
        children: [/*#__PURE__*/_jsxs(motion.div, {
          className: "rounded-[2rem] bg-white shadow-2xl border border-gray-200 overflow-hidden",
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
            className: "p-8",
            children: [/*#__PURE__*/_jsxs("div", {
              className: "flex items-center gap-3 mb-6",
              children: [/*#__PURE__*/_jsx(MapPin, {
                className: "w-8 h-8 text-[#1A3C6E]"
              }), /*#__PURE__*/_jsx("div", {
                children: /*#__PURE__*/_jsx("h2", {
                  className: "text-3xl font-semibold",
                  children: "Vijayawada at a Glance"
                })
              })]
            }), /*#__PURE__*/_jsxs("div", {
              className: "grid gap-4 sm:grid-cols-2",
              children: [/*#__PURE__*/_jsxs("div", {
                className: "space-y-3",
                children: [/*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Name: "
                  }), cityInfo.name]
                }), /*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Population: "
                  }), cityInfo.population]
                }), /*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Area: "
                  }), cityInfo.area]
                }), /*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Mayor: "
                  }), cityInfo.mayor]
                })]
              }), /*#__PURE__*/_jsxs("div", {
                className: "space-y-3",
                children: [/*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Established: "
                  }), cityInfo.established]
                }), /*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Email: "
                  }), cityInfo.email]
                }), /*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Phone: "
                  }), cityInfo.phone]
                }), /*#__PURE__*/_jsxs("p", {
                  className: "text-sm text-gray-600",
                  children: [/*#__PURE__*/_jsx("span", {
                    className: "font-semibold text-gray-900",
                    children: "Website: "
                  }), cityInfo.website]
                })]
              })]
            }), /*#__PURE__*/_jsx("div", {
              className: "mt-6 text-sm text-gray-600 space-y-3",
              children: [/*#__PURE__*/_jsx("p", {
                children: "Vijayawada is a major urban center in Andhra Pradesh, known for smart infrastructure upgrades, transport connectivity, and citizen-first digital services."
              }), /*#__PURE__*/_jsx("p", {
                children: "This page delivers the city details and an interactive map module so residents can locate services, offices, and civic landmarks quickly."
              })]
            })]
          })]
        }), /*#__PURE__*/_jsxs(motion.div, {
          className: "rounded-[2rem] bg-white shadow-2xl border border-gray-200 overflow-hidden",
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
            className: "p-8 flex items-center gap-3 border-b border-gray-100",
            children: [/*#__PURE__*/_jsx(Globe2, {
              className: "w-7 h-7 text-[#00C2CB]"
            }), /*#__PURE__*/_jsx("h2", {
              className: "text-2xl font-semibold",
              children: "City Map"
            })]
          }), /*#__PURE__*/_jsx("div", {
            className: "h-96 bg-gray-100",
            children: /*#__PURE__*/_jsx("iframe", {
              title: "Vijayawada City Map",
              src: "https://www.openstreetmap.org/export/embed.html?bbox=80.6315%2C16.4829%2C80.6800%2C16.5170&layer=mapnik&marker=16.4993%2C80.6480",
              className: "w-full h-full border-0",
              loading: "lazy"
            })
          }), /*#__PURE__*/_jsx("div", {
            className: "p-6",
            children: /*#__PURE__*/_jsx("p", {
              className: "text-sm text-gray-600",
              children: "Use the embedded city map to explore Vijayawada's central locations, transport corridors, and civic landmarks directly from the app."
            })
          })]
        })]
      }), /*#__PURE__*/_jsxs("aside", {
        className: "space-y-6",
        children: [/*#__PURE__*/_jsxs(motion.div, {
          className: "rounded-[2rem] bg-white shadow-2xl border border-gray-200 p-6",
          initial: {
            opacity: 0,
            y: 20
          },
          animate: {
            opacity: 1,
            y: 0
          },
          transition: {
            delay: 0.15
          },
          children: [/*#__PURE__*/_jsxs("div", {
            className: "flex items-center gap-3 mb-4",
            children: [/*#__PURE__*/_jsx(Info, {
              className: "w-7 h-7 text-[#FF6B35]"
            }), /*#__PURE__*/_jsx("h3", {
              className: "text-xl font-semibold",
              children: "Quick Facts"
            })]
          }), /*#__PURE__*/_jsx("ul", {
            className: "space-y-3 text-sm text-gray-600",
            children: [/*#__PURE__*/_jsx("li", {
              children: "City name, population, area, mayor, and contact details are available for all visitors."
            }), /*#__PURE__*/_jsx("li", {
              children: "The interactive map highlights central Vijayawada and nearby public services."
            }), /*#__PURE__*/_jsx("li", {
              children: "Residents can use this page as a quick city guide before logging into the portal."
            })]
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "rounded-[2rem] bg-[#1A3C6E] text-white p-6 shadow-2xl",
          children: /*#__PURE__*/_jsxs("div", {
            className: "space-y-4",
            children: [/*#__PURE__*/_jsx("h3", {
              className: "text-2xl font-semibold",
              children: "Need help?"
            }), /*#__PURE__*/_jsx("p", {
              className: "text-sm leading-6",
              children: "If you need more city info, return to the onboarding or continue to login to access services and citizen support."
            }), /*#__PURE__*/_jsx(Button, {
              onClick: () => navigate('/login'),
              className: "w-full bg-white text-[#1A3C6E] hover:bg-white/90",
              children: "Continue to Login"
            })]
          })
        })]
      })]
    })]
  });
}
