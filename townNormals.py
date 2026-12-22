"""Corner normals for split UV islands. Called by the Blender authoring pass."""
import numpy as np

def shade_mesh(geo,material_list):
    # Positions across split paint/UV borders refer to the same point for
    # shading. Keep corners at creases separate, even on shared vertices.
    geo.update()
    nl=len(geo.loops)
    if not nl:return
    nv=len(geo.vertices)
    nf=len(geo.polygons)
    p=np.empty((nv,3),np.float32)
    geo.vertices.foreach_get('co',p.ravel())
    n=np.empty((nf,3),np.float32)
    geo.polygons.foreach_get('normal',n.ravel())
    assert np.isfinite(n).all(),geo.name
    lengths=np.empty(nf,np.int32)
    geo.polygons.foreach_get('loop_total',lengths)
    polys=np.repeat(np.arange(nf),lengths)
    vi=np.empty(nl,np.int32)
    geo.loops.foreach_get('vertex_index',vi)
    normals=n[polys]
    # Angle weighting avoids a highlight break at a high-valence vertex,
    # particularly on a car wing or a lampshade.
    index=np.arange(nl,dtype=np.int32)
    last=np.cumsum(lengths)-1
    first=last-lengths+1
    previous=index-1;previous[first]=last
    following=index+1;following[last]=first
    P=p[vi]
    a=P[previous]-P;b=P[following]-P
    corner=np.arctan2(np.linalg.norm(np.cross(a,b),axis=1),np.einsum('ij,ij->i',a,b))
    corner=np.maximum(.02,corner)
    kinds=np.asarray(material_list,np.int32)[polys]
    keys=np.column_stack((np.rint(P*100000).astype(np.int32),kinds))
    _,inverse,counts=np.unique(keys,axis=0,return_inverse=True,return_counts=True)
    inverse=inverse.reshape(-1)
    order=np.argsort(inverse)
    # Batch all corners with equal neighbourhood size into a matrix product.
    start=np.cumsum(counts)-counts
    out=normals.copy()
    for size in np.unique(counts):
        if size==1:continue
        ids=order[start[counts==size,None]+np.arange(size)[None,:]]
        directions=normals[ids]
        dots=np.einsum('nik,njk->nij',directions,directions)
        # Smooth continuous curves; keep rubber trim and facade corners crisp.
        adjacent=dots>.626
        total=np.einsum('nij,nj,njk->nik',adjacent,corner[ids],directions)
        out[ids]=total/np.maximum(np.linalg.norm(total,axis=2,keepdims=True),1.e-8)
    assert np.isfinite(out).all(),geo.name
    geo.polygons.foreach_set('use_smooth',np.ones(nf,dtype=bool))
    geo.normals_split_custom_set(out.tolist())
    geo.update()
