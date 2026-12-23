import type {Request, Response, NextFunction} from 'express';

export const validateNumbericId = (
  req: Request<{id: string}>,
  res: Response<{message: string}>,
  next: NextFunction
): void => {
  const {id} = req.params;

  if(!/^\d+$/.test(id)){
    res.status(400).json({ message: "Pet ID must be number" })
  }
  else{
    next()
  }
}

export const pleaseAuth = (
  req: Request<{password: string}>,
  res: Response<{message: string}>,
  next: NextFunction
) => {
  const { password } = req.query;

  if(password === "please"){
    next()
  }
  else{
    res.status(401).json({message: "Unauthorised access"})
  }
}