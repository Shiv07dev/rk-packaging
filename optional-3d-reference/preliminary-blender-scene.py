import bpy, math, json, os
from mathutils import Vector, Euler
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.context.scene.render.engine='CYCLES'
scene=bpy.context.scene;scene.cycles.samples=48;scene.cycles.use_denoising=False
scene.render.resolution_x=1180;scene.render.resolution_y=1000;scene.render.resolution_percentage=85
scene.world.color=(.27,.23,.19)
def mat(name,c,rough=.6,metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 return m
kraft=mat('Natural kraft',(.52,.32,.14),.83)
kraftEdge=mat('Kraft cut edges',(.32,.17,.065),.9)
ivory=mat('Ivory cardboard',(.92,.89,.81),.52)
dark=mat('Charcoal ink',(.046,.037,.032),.7)
gold=mat('Gold foil',(.75,.49,.16),.28,.74)
white=mat('Cream print',(.95,.90,.78),.6)
ground=mat('Studio backdrop',(.79,.70,.57),.85)
model=[]
def box(n,loc,dim,m,rot=0,bevel=.018):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=n;o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler[2]=rot;o.data.materials.append(m)
 if bevel:
  b=o.modifiers.new('Soft paper edges','BEVEL');b.width=bevel;b.segments=2;nrm=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 model.append(o);return o
def local(center, p, theta):
 x,y,z=p;return (center[0]+x*math.cos(theta)-y*math.sin(theta),center[1]+x*math.sin(theta)+y*math.cos(theta),center[2]+z)
def carton(name,c,w,d,h,th,m,closed=False,lidangle=math.radians(78)):
 t=.055
 def part(s,p,dim,ma=m):
  return box(name+s,local(c,p,th),dim,ma,th,.012)
 part(' bottom',(0,0,t/2),(w,d,t))
 part(' front',(0,-d/2+t/2,h/2),(w,t,h))
 part(' rear',(0,d/2-t/2,h/2),(w,t,h))
 part(' left',(-w/2+t/2,0,h/2),(t,d,h))
 part(' right',(w/2-t/2,0,h/2),(t,d,h))
 if closed:
  part(' lid',(0,0,h+t/2),(w+.045,d+.045,t*1.5))
 else:
  # hinged lid extends upward from rear hinge
  L=d
  lid=box(name+' open lid',local(c,(0,d/2+L/2*math.cos(lidangle),h+L/2*math.sin(lidangle)),th),(w,d,t),m,th,.012)
  lid.rotation_euler=Euler((lidangle,0,th),'XYZ')
 return 
def cyl(n,loc,r,depth,m,theta=0):
 bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=depth,location=loc);o=bpy.context.object;o.name=n;o.rotation_euler[2]=theta;o.data.materials.append(m);b=o.modifiers.new('Foil edge bevel','BEVEL');b.width=.012;b.segments=3;o.modifiers.new('Normals','WEIGHTED_NORMAL');model.append(o);return o
def text_obj(n,txt,loc,sz,m,rz=0,rx=0):
 bpy.ops.object.text_add(location=loc);o=bpy.context.object;o.name=n;o.data.body=txt;o.data.size=sz;o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.extrude=.0015;o.rotation_euler=(rx,0,rz);o.data.materials.append(m);model.append(o);return o
# rear stack: closed white carton atop kraft base, open white cake carton, front pizza and gold boards
carton('Kraft carton',(-.9,.55,0),2.36,1.83,1.03,-.13,kraft,True)
carton('Printed ivory box',(-.88,.57,1.10),2.12,1.64,.68,-.13,ivory,True)
# typography printed onto closed lid
text_obj('RK on lid','RK',(-.88,.70,1.881),.54,dark,-.13)
text_obj('Packaging on lid','PACKAGING',(-.85,.32,1.882),.14,dark,-.13)
carton('Open cake box',(1.25,.75,0),2.03,1.82,.78,.16,ivory,False,math.radians(75))
# gold cake board inside
cyl('Gold cake base',(1.25,.75,.11),.72,.06,gold)
# front pizza box (thin)
carton('Pizza carton',(-.72,-1.25,0),2.4,2.03,.32,-.2,kraft,True)
text_obj('Pizza lid','PIZZA',(-.72,-1.29,.404),.34,dark,-.2)
text_obj('Pizza lid caption','PACKAGING',(-.66,-1.62,.405),.13,dark,-.2)
# board stack on front right
for i,r in enumerate([.90,.84,.76,.67]):
 cyl('Cake board '+str(i),(1.21,-1.29,.05+i*.08),r,.065,kraftEdge)
 cyl('Gold surface '+str(i),(1.21,-1.29,.086+i*.08),r,.012,gold)
# square board underneath front right
box('Square foil board',(1.78,-1.69,.032),(1.72,1.72,.052),gold,.16,.015)
# export GLB for future reuse and compact triangles for interactive browser model
bpy.ops.object.select_all(action='DESELECT')
for o in model:o.select_set(True)
bpy.context.view_layer.objects.active=model[0]
bpy.ops.export_scene.gltf(filepath=os.path.abspath('dist/assets/rk-packaging.glb'),export_format='GLB',use_selection=True)
deps=bpy.context.evaluated_depsgraph_get(); positions=[];normals=[];colors=[]
for o in model:
 ev=o.evaluated_get(deps);mesh=ev.to_mesh()
 if not mesh: continue
 mesh.calc_loop_triangles()
 c=o.data.materials[0].diffuse_color[:3] if o.data.materials else (.7,.6,.5)
 for tr in mesh.loop_triangles:
  normal=ev.matrix_world.to_3x3() @ tr.normal;normal.normalize()
  for vid in tr.vertices:
   v=ev.matrix_world @ mesh.vertices[vid].co
   positions.extend([round(v.x,4),round(v.z,4),round(-v.y,4)]);normals.extend([round(normal.x,4),round(normal.z,4),round(-normal.y,4)]);colors.extend([round(float(k)**.65,4) for k in c])
 ev.to_mesh_clear()
json.dump({'p':positions,'n':normals,'c':colors},open('dist/assets/scene.json','w'),separators=(',',':'))
bpy.ops.object.select_all(action='DESELECT')
# studio ground
box('Studio floor',(0,0,-.09),(200,200,.12),ground,0,0)
def aim(o,t):o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def light(n,location,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=location);o=bpy.context.object;o.name=n;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;aim(o,(0,0,.5))
light('Large softbox',(-4,-4,7),1400,6,(1,.89,.72))
light('Fill',(5,-1,5),900,5,(1,.96,.87))
light('Rim',(0,6,6),1800,4,(1,.83,.63))
bpy.ops.object.camera_add(location=(7.6,-10.2,8.6));camera=bpy.context.object;aim(camera,(0,-.05,.75));camera.data.type='ORTHO';camera.data.ortho_scale=6.65;scene.camera=camera
scene.view_settings.view_transform='AgX'
scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/assets/hero.png')
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('rk-packaging-scene.blend'))
bpy.ops.render.render(write_still=True)
