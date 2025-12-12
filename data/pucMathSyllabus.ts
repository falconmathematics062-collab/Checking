
export interface Syllabus {
  [classLevel: string]: {
    [chapterName: string]: string[];
  };
}

export const syllabus: Syllabus = {
  '11': {
    'Sets': ['Introduction to Sets', 'Sets and their Representations', 'The Empty Set, Finite and Infinite Sets', 'Equal and Subsets', 'Venn Diagrams and Operations on Sets', 'Complement of a Set'],
    'Relations and Functions': ['Cartesian Products of Sets', 'Relations', 'Functions'],
    'Trigonometric Functions': ['Angles', 'Trigonometric Functions', 'Trigonometric Functions of Sum and Difference of Two Angles'],
    'Complex Numbers and Quadratic Equations': ['Complex Numbers', 'Algebra of Complex Numbers', 'Modulus and Conjugate'],
    'Linear Inequalities': ['Inequalities', 'Algebraic Solutions and Graphical Representation'],
    'Permutations and Combinations': ['Fundamental Principle of Counting', 'Permutations', 'Combinations'],
    'Binomial Theorem': ['Binomial Theorem for Positive Integral Indices'],
    'Sequences and Series': ['Sequences and Series', 'Geometric Progression (G.P.)', 'Relationship Between A.M. and G.M.'],
    'Straight Lines': ['Slope of a Line', 'Various Forms of the Equation of a Line', 'Distance of a Point From a Line'],
    'Conic Sections': ['Sections of a Cone', 'Circle', 'Parabola', 'Ellipse', 'Hyperbola'],
    'Introduction to Three Dimensional Geometry': ['Coordinate Axes and Planes', 'Coordinates of a Point in Space', 'Distance between Two Points'],
    'Limits and Derivatives': ['Intuitive Idea of Derivatives', 'Limits', 'Limits of Trigonometric Functions', 'Derivatives'],
    'Statistics': ['Measures of Dispersion', 'Range and Mean Deviation', 'Variance and Standard Deviation'],
    'Probability': ['Events and Probability'],
  }
};