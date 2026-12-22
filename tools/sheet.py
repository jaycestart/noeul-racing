import sys
from PIL import Image
o,n,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);I=[Image.open(f) for f in sys.argv[4:]]
h=w*I[0].height//I[0].width;S=Image.new('RGB',(w*n,h*((len(I)+n-1)//n)))
for i,m in enumerate(I):S.paste(m.resize((w,h)),(i%n*w,i//n*h))
S.save(o,quality=88)
