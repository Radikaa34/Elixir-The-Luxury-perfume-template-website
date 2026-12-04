import sys; import os
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,HERE)
from lib import *
for k in ['noir','rouge','amber','oud','iris','pluie']:
    reset(100,100); bottle(k)
    bpy.ops.export_scene.gltf(filepath=os.path.join(HERE,'..','public','models',f'{k}.glb'),export_format='GLB',export_apply=True,export_yup=True)
