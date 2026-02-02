
                                                                                                                                                                                                              
  1. Bookshelf.tsx line 9: Changed SENSITIVITY from 300 to 600 - now each scroll tick moves ~1 book instead of ~2, fixing the skipping issue                                                                  
  2. Bookshelf.tsx lines 20-23: Changed spring to stiffness: 150, damping: 25 - softer response for smoother scrolling                                                                                        
  3. BookItem.tsx lines 58-62: Changed spring to stiffness: 200, damping: 25 - reduced oscillation in individual book animations                                                                              
   

This is an informational question, so I'll answer directly:                                                                                                                                                 
                                                                                                                                                                                                              
  Book Size                                                                                                                                                                                                   
                                                                                                                                                                                                              
  BookItem.tsx line 70:                                                                                                                                                                                       
  className="relative w-40 h-60 ..."                                                                                                                                                                          
  - w-40 = 160px width                                                                                                                                                                                        
  - h-60 = 240px height                                                                                                                                                                                       
                                                                                                                                                                                                              
  Also update the container in Bookshelf.tsx line 113 to match:                                                                                                                                               
  <div className="relative w-40 h-60">                                                                                                                                                                        
                                                                                                                                                                                                              
  Distance Between Books / Number Visible                                                                                                                                                                     
                                                                                                                                                                                                              
  Bookshelf.tsx line 11:                                                                                                                                                                                      
  const ITEM_SPACING = 0.18;                                                                                                                                                                                  
  - Smaller value = books closer together, more visible at once                                                                                                                                               
  - Larger value = books more spread out, fewer visible                                                                                                                                                       
                                                                                                                                                                                                              
  Bookshelf.tsx line 95:                                                                                                                                                                                      
  return offset / 5; // 5 books visible on each side                                                                                                                                                          
  - Change 5 to control how many books appear on each side of center                                                                                                                                          
  - Smaller number = fewer books visible, more spread out                                                                                                                                                     
  - Larger number = more books visible, packed tighter                                                                                                                                                        
                                                               