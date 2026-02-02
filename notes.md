
                                                                                                                                                                                                              
  1. Bookshelf.tsx line 9: Changed SENSITIVITY from 300 to 600 - now each scroll tick moves ~1 book instead of ~2, fixing the skipping issue                                                                  
  2. Bookshelf.tsx lines 20-23: Changed spring to stiffness: 150, damping: 25 - softer response for smoother scrolling                                                                                        
  3. BookItem.tsx lines 58-62: Changed spring to stiffness: 200, damping: 25 - reduced oscillation in individual book animations                                                                              
   